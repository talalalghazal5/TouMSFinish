<?php

namespace App\Http\Controllers;

use App\Http\Requests\HotelBookingRequest;
use App\Http\Requests\StoreHotelRequest;
use App\Http\Requests\UpdateHotelRequest;
use App\Models\Booking;
use App\Models\Hotel;
use App\Models\User;
use App\Models\user_hotel;
use Exception;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class HotelController extends Controller
{ ///Store
    public function store(StoreHotelRequest $request)
    {

        $validateData = $request->validated();

        if ($request->hasFile('image1')) {

            $path = $request->file('image1')->store('Hotel_photo', 'public');
            $validateData['image1'] = $path;
        }
        if ($request->hasFile('image2')) {
            $validateData['image2'] = $request->file('image2')->store('Hotel_photo', 'public');
        }
        if ($request->hasFile('image3')) {
            $validateData['image3'] = $request->file('image3')->store('Hotel_photo', 'public');
        }
        if ($request->hasFile('image4')) {
            $validateData['image4'] = $request->file('image4')->store('HotelpHotel_photohoto', 'public');
        }
        $hotel = Hotel::create($validateData);


        return response()->json([
            'message' => 'Hotel added successfully',
            'data' => $hotel
        ], 201);
    }

    ////All Hotels
    public function index()
    {
        $hotels = Hotel::all();
        return response()->json($hotels, 200);
    }
    ///Confirm Admin

    public function confirm($hoteId)
    {
        try {
            $hotel = Hotel::findOrfail($hoteId);

            $hotel->update([
                'status' => 'confirmed'
            ]);

            return response()->json([
                'message' => 'Your Hotel has been booked',
                'Hotel' => $hotel
            ], 200);
        } catch (Exception) {
            return response()->json(['message' => 'There is no Hotel Booking Request matching'], 404);
        }
    }
    //////////////
    public function ShowHotelById($id)
    {
        $hotel = Hotel::findOrfail($id);
        return response()->json($hotel, 200);
    }
    ///Update
    public function update(UpdateHotelRequest $request, $id)
    {
        try {
            $validateData = $request->validated();
            $hotel = Hotel::findOrfail($id);
            foreach (['image1', 'image2', 'image3', 'image4'] as $field) {
                if ($request->hasFile($field)) {
                    $path = $request->file($field)->store('Hotel_photo', 'public');
                    $validateData[$field] = $path;
                }
                $hotel->update($validateData);
                return response()->json([
                    'message' => 'Hotel updated successfully',
                    'data' => $hotel
                ], 201);
            }
        } catch (Exception) {
            return response()->json(['message' => 'Hotel is not existed'], 404);
        }
    }

    ///Delete
    public function destroy($id)
    {
        try {
            $hotel = Hotel::findOrfail($id);


            $hotel->delete();
            return response()->json(null, 204);
        } catch (Exception) {
            return response()->json(['message' => 'Hotel is not existed'], 404);
        }
    }
    public function destroyhotelbooking($id)
    {
        try {
            $hotel = user_hotel::findOrfail($id);
            if ($hotel->payment_status === 'paid') {
                return response()->json([
                    'message' => 'هذا الحجز لا يمكن حذفه'
                ], 400);
            }
            $hotel->delete();
            return response()->json(null, 204);
        } catch (Exception) {
            return response()->json(['message' => 'Hotel is not existed'], 404);
        }
    }
       public function getHotelBookings($hotel_id)
    {

    $flights = user_hotel::with('user')
        ->where('hotel_id', $hotel_id)
        ->get();

    return response()->json($flights, 200);
    }
    public function getmyhotels()
{
    $user_Id = Auth::user()->id;

    $hotels = user_hotel ::with('hotel')
        ->where('user_id', $user_Id)
        ->get();

    return response()->json($hotels, 200);
}
   public function getBookingHotels($user_Id)
{
   // $user_Id = Auth::user()->id;

    $hotels = user_hotel ::with('hotel')
        ->where('user_id', $user_Id)
        ->get();

    return response()->json($hotels, 200);
}


       // return response()->json($hotels, 200);

    // public function addbookingsToHotel(Request $request, $hotelId)
    // {
    //     $hotel = Hotel::findOrfail($hotelId);
    //     $hotel->bookings()->attach($request->booking_id);
    //     return response()->json('Booking done ,waiting for payment', 200);
    // }
    public function showHotelByCityName($cityName)
    {
        $hotel = Hotel::getHotelByCityName($cityName);

        if ($hotel) {
            return response()->json($hotel);
        }

        return response()->json(['message' => ' Not found'], 404);
    }
      public function showHotelByName($hotelName)
    {
        $hotel = Hotel::getHotelByName($hotelName);

        if ($hotel) {
            return response()->json($hotel);
        }

        return response()->json(['message' => ' Not found'], 404);
    }

    public function ShowMostFamiliarHotels()
    {
        $fiveStarHotels = Hotel::fiveStars()->get();
        return response()->json($fiveStarHotels, 200);
    }
//     public function addbookingsToHotel(HotelBookingRequest $request, $hotelId)
//     {
//         $user_id = Auth::user()->id;
//         $hotel = Hotel::findOrfail($hotelId);
//          $validateData = $request->validated();
//         $hotel->bookingRooms($request->numberOfRooms);
//         if ($request->bookingStatus === 'econom') {

//             $hotelDayPriceEconom = $hotel->hotelDayPriceEconom * $request->numberOfDays;
//             $total_price_hotel = $hotelDayPriceEconom * $request->numberOfRooms;

//         } elseif ($request->bookingStatus === 'vip') {

//             $hotelDayPriceVip = $hotel->hotelDayPriceVip * $request->numberOfDays;
//             $total_price_hotel = $hotelDayPriceVip * $request->numberOfRooms;

//         } elseif ($request->bookingStatus === 'super') {

//             $hotelDayPriceSuper = $hotel->hotelDayPriceSuper * $request->numberOfDays;
//             $total_price_hotel = $hotelDayPriceSuper * $request->numberOfRooms;

//         }


//         $validateDat = user_hotel::create($validateData);
//             return response()->json(
//     user_hotel::with('hotel')->find($validateDat->id),
//     200
// );}
//  'user_id' => $user_id,
//             'hotel_id' => $hotelId,
//             'bookingStatus' => $request->bookingStatus,
//             'bookingTime'=>$request->bookingTime,
//             'numberOfDays' => $request->numberOfDays,
//             'numberOfRooms' => $request->numberOfRooms,
//             'total_price_hotel' => $total_price_hotel

        //$user_hotel = user_hotel::findOrfail($user_id);
       // $validateData['bookingDate'] = $user_hotel->bookingDate;
        //    return $user_hotel->load([
        //         'hotel'
        //     ]);
        // $validateData->load('hotel');
        // return response()->json($validateData, 200);
        public function addbookingsToHotel(HotelBookingRequest $request, $hotelId)
{
    try {
        $user_id = Auth::id();

        $hotel = Hotel::findOrFail($hotelId);

        $validateData = $request->validated();

        // بيانات لا نأخذها من المستخدم
        $validateData['user_id'] = $user_id;
        $validateData['hotel_id'] = $hotelId;

        // حجز الغرف
       // $hotel->bookingRooms($request->numberOfRooms);

        // حساب السعر
        if ($request->bookingStatus === 'econom') {

            $hotelDayPriceEconom = $hotel->hotelDayPriceEconom * $request->numberOfDays;

            $total_price_hotel =
                $hotelDayPriceEconom * $request->numberOfRooms;

        } elseif ($request->bookingStatus === 'vip') {

            $hotelDayPriceVip = $hotel->hotelDayPriceVip * $request->numberOfDays;

            $total_price_hotel =
                $hotelDayPriceVip * $request->numberOfRooms;

        } elseif ($request->bookingStatus === 'super') {

            $hotelDayPriceSuper = $hotel->hotelDayPriceSuper * $request->numberOfDays;

            $total_price_hotel =
                $hotelDayPriceSuper * $request->numberOfRooms;

        } else {

            return response()->json([
                'message' => 'نوع الحجز غير صحيح'
            ], 422);
        }

        // إضافة السعر المحسوب
        $validateData['total_price_hotel'] = $total_price_hotel;

        // حالة الدفع الافتراضية
        $validateData['payment_status'] = 'pending';

        // إنشاء الحجز
        $booking = user_hotel::create($validateData);

        return response()->json(
            user_hotel::with('hotel')->find($booking->id),
            201
        );

    } catch (\Exception $e) {

        return response()->json([
            'message' => $e->getMessage()
        ], 400);
    }
}


}
