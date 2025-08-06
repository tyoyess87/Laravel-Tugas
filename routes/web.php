<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\InventarisController;

Route::get('/', [InventarisController::class, 'index']);
Route::get('/inventaris/data', [InventarisController::class, 'getData']);
Route::post('/inventaris', [InventarisController::class, 'store']);
Route::get('/inventaris/{id}', [InventarisController::class, 'edit']);
Route::put('/inventaris/{id}', [InventarisController::class, 'update']);
Route::delete('/inventaris/{id}', [InventarisController::class, 'destroy']);