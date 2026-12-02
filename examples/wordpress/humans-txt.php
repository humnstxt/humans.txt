<?php
/**
 * Plugin Name: humans.txt
 * Description: Serves /humans.txt with the site's authors, and adds <link rel="author"> to every page.
 *
 * Install: save this file as wp-content/mu-plugins/humans-txt.php (create the folder if needed).
 * Must-use plugins load automatically, so there is nothing to activate.
 * It lists every user who has published a post; edit $extra_team to add others.
 */

add_action('init', function () {
    $path = parse_url($_SERVER['REQUEST_URI'] ?? '', PHP_URL_PATH);
    if ($path !== '/humans.txt') {
        return;
    }

    $extra_team = [
        // ['role' => 'Designer', 'name' => 'Sam Rivera', 'website' => 'https://sam.example'],
    ];

    header('Content-Type: text/plain; charset=utf-8');
    echo "/* TEAM */\n\n";
    foreach (get_users(['has_published_posts' => true]) as $user) {
        echo "\tAuthor: {$user->display_name}\n";
        if ($user->user_url) {
            echo "\tWebsite: {$user->user_url}\n";
        }
        echo "\n";
    }
    foreach ($extra_team as $p) {
        echo "\t{$p['role']}: {$p['name']}\n\tWebsite: {$p['website']}\n\n";
    }

    $latest = get_lastpostmodified('gmt');
    echo "/* SITE */\n\n";
    echo "\tLast update: " . ($latest ? gmdate('Y/m/d', strtotime($latest)) : gmdate('Y/m/d')) . "\n";
    echo "\tLanguage: " . get_bloginfo('language') . "\n";
    echo "\tSoftware: WordPress\n";
    exit;
});

add_action('wp_head', function () {
    echo '<link rel="author" type="text/plain" href="' . esc_url(home_url('/humans.txt')) . '">' . "\n";
});
