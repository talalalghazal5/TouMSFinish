<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class AdminSeeder extends Seeder
{
    public function run(): void
    {
        User::updateOrCreate(
             ['email' => env('ADMIN1_EMAIL')],
    [
        'name' => 'Kaes Al Fares',
        'password' => Hash::make(env('ADMIN1_PASSWORD')),
        'role' => 'admin',
    ]
        );

        User::updateOrCreate(
            ['email' => env('ADMIN2_EMAIL')],
    [
        'name' => 'Doha Al Arbeed',
        'password' => Hash::make(env('ADMIN2_PASSWORD')),
        'role' => 'admin',
    ]
        );

        User::updateOrCreate(
            ['email' => env('ADMIN3_EMAIL')],
    [
        'name' => 'Rama Askole',
        'password' => Hash::make(env('ADMIN3_PASSWORD')),
        'role' => 'admin',
    ]
        );
    }
}
