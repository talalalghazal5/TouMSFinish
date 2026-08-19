<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class HotelBookingRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            //   'user_id' => 'required|exists:users,id',
            // 'hotel_id' => 'required|exists:hotels,id',
            'bookingStatus' => 'required|string',
            'bookingTime' => 'required|date',
            'numberOfDays' => 'required|integer|min:1',
            'numberOfRooms' => 'required|integer|min:1',
            //'total_price_hotel' => 'required|numeric|min:0',
        ];
    }
}
