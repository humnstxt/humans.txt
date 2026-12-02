<?php
// Plain PHP: serves humans.txt built from a list of people.
// Route /humans.txt here with the .htaccess file next to this one.
// "Last update" is the date this file was last changed.

$team = [
    ['role' => 'Developer', 'name' => 'Alex Doe', 'website' => 'https://alex.example', 'from' => 'Lisbon, Portugal'],
    ['role' => 'Designer', 'name' => 'Sam Rivera', 'website' => 'https://sam.example', 'from' => 'Mexico City, Mexico'],
];

header('Content-Type: text/plain; charset=utf-8');

echo "/* TEAM */\n\n";
foreach ($team as $p) {
    echo "\t{$p['role']}: {$p['name']}\n\tWebsite: {$p['website']}\n\tFrom: {$p['from']}\n\n";
}
echo "/* SITE */\n\n";
echo "\tLast update: " . gmdate('Y/m/d', filemtime(__FILE__)) . "\n";
echo "\tLanguage: English\n";
echo "\tComponents: PHP\n";
