<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;


Route::get('/', [App\Http\Controllers\PostController::class,'index']);

Route::resource('posts',\App\Http\Controllers\PostController::class);

?>