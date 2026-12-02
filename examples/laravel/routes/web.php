<?php
// Laravel: add this route to routes/web.php.
// Or simply put a static file at public/humans.txt.

use Illuminate\Support\Facades\Route;

Route::get('/humans.txt', function () {
    $team = [
        ['role' => 'Developer', 'name' => 'Alex Doe', 'website' => 'https://alex.example', 'from' => 'Lisbon, Portugal'],
        ['role' => 'Designer', 'name' => 'Sam Rivera', 'website' => 'https://sam.example', 'from' => 'Mexico City, Mexico'],
    ];

    $lines = ["/* TEAM */", ""];
    foreach ($team as $p) {
        array_push($lines, "\t{$p['role']}: {$p['name']}", "\tWebsite: {$p['website']}", "\tFrom: {$p['from']}", "");
    }
    // When composer.lock last changed: a simple stand-in for your last deploy. Or use a fixed date.
    $lastUpdate = date('Y/m/d', filemtime(base_path('composer.lock')));
    array_push($lines, "/* SITE */", "", "\tLast update: {$lastUpdate}", "\tLanguage: English", "\tComponents: Laravel", "");

    return response(implode("\n", $lines), 200)->header('Content-Type', 'text/plain; charset=utf-8');
});
