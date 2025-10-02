<?php

namespace App\Helpers;

use Illuminate\Http\JsonResponse;
use Illuminate\Http\Resources\Json\ResourceCollection;
use Illuminate\Pagination\LengthAwarePaginator;

class ResponseHelper
{
    public static function success(
        $data = null,
        string $message = 'Success',
        int $statusCode = 200
    ): JsonResponse {
        $response = [
            'status' => 'success',
            'message' => $message,
            'data' => $data,
        ];

        // Gestion automatique de la pagination
        if ($data instanceof ResourceCollection && $data->resource instanceof LengthAwarePaginator) {
            $response['data'] = $data->resource->items();
            $response['pagination'] = self::formatPagination($data->resource);
        } elseif ($data instanceof LengthAwarePaginator) {
            $response['data'] = $data->items();
            $response['pagination'] = self::formatPagination($data);
        }

        return response()->json($response, $statusCode);
    }

    public static function error(
        string $message = 'Error',
        int $statusCode = 400,
        ?array $errors = null
    ): JsonResponse {
        $response = [
            'status' => 'error',
            'message' => $message,
            'errors' => $errors,
        ];

        return response()->json($response, $statusCode);
    }

    protected static function formatPagination(LengthAwarePaginator $paginator): array
    {
        return [
            'total' => $paginator->total(),
            'per_page' => $paginator->perPage(),
            'current_page' => $paginator->currentPage(),
            'last_page' => $paginator->lastPage(),
            'next_page_url' => $paginator->nextPageUrl(),
            'prev_page_url' => $paginator->previousPageUrl(),
            'from' => $paginator->firstItem(),
            'to' => $paginator->lastItem(),
        ];
    }
}
