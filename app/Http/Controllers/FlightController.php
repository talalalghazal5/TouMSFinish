<?php

namespace App\Http\Controllers;

use App\Http\Requests\FlightBookingRequest;
use App\Http\Requests\StoreFlightRequest;
use App\Http\Requests\UpdateFlightRequest;
use App\Models\Booking;
use App\Models\Flight;
use App\Models\User;
use App\Models\user_flight;
use App\Notifications\UserNotification;
use Exception;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Notification;

class FlightController extends Controller
{

    public function store(StoreFlightRequest $request)
    {
        try {

            $validateData = $request->validated();
            // if ($request->hasFile('image')) {

            //     $path = $request->file('image')->store('Flight photo', 'public');
            //     $validateData['image'] = $path;
            // }
            $flight = Flight::create($validateData);
        } catch (\Exception $e) {
            return response()->json([
                'error' => $e->getMessage(),
            ], 500);

        }
        ;

        return response()->json([
            'message' => 'Flght added successfully',
            'data' => $flight
        ], 201);
    }
    ///AllFlight
    public function index()
    {
        $flights = Flight::all();
        return response()->json($flights, 200);
    }
    /////getFlightByID

    public function show($id)
    {
        try {

            $flight = Flight::findOrfail($id);
            return response()->json($flight, 200);
//                  return response()->json(
//     user_flight::with('flight')->find($flight->id),
//     200
// );
        } catch (Exception) {
            return response()->json(['message' => 'Flight is not existed'], 404);
        }
    }


    ///Update
    public function update(UpdateFlightRequest $request, $id)
    {
        $validateData = $request->validated();
        try {
            $flight = Flight::findOrfail($id);
            // if ($request->hasFile('image')) {

            //     $path = $request->file('image')->store('Flight photo', 'public');
            //     $validateData['image'] = $path;
            // }
            $flight->update($validateData);
            return response()->json([
                'message' => 'Flight updated successfully',
                'data' => $flight
            ], 201);
        } catch (Exception) {
            return response()->json(['message' => 'Flight is not existed'], 404);
        }
    }

    ///Delete
    public function destroy($id)
    {
        try {
            $flight = Flight::findOrfail($id);


            $flight->delete();
            return response()->json(null, 204);
        } catch (Exception) {
            return response()->json(['message' => 'Flight is not existed'], 404);
        }
    }
    public function destroyflightbooking($id)
    {
        try {
            $flight = user_flight::findOrfail($id);
            if ($flight->payment_status === 'paid') {
                return response()->json([
                    'message' => 'هذا الحجز لا يمكن حذفه'
                ], 400);
            }

            $flight->delete();
            return response()->json(null, 204);
        } catch (Exception) {
            return response()->json(['message' => 'Flight is not existed'], 404);
        }
    }

    //Confirm Admin

    // public function confirm($flightId)
    // {
    //     try {
    //         $flight = Flight::findOrfail($flightId);


    //         $flight->update([
    //             'status' => 'confirmed'
    //         ]);

    //         return response()->json([
    //             'message' => 'Your Flight has been booked',
    //             'flight' => $flight
    //         ], 200);
    //     } catch (Exception) {
    //         return response()->json(['message' => 'There is no Flight Booking Request matching'], 404);
    //     }
    // }
    //Booking

    public function getBookingFlights()
    {
        $user_Id = Auth::user()->id;
        $flights = User::findOrfail($user_Id)->flights;
        return response()->json($flights, 200);
    }
     public function getFlightBookings($flightId)
    {

    $flights = user_flight::with('user')
        ->where('flight_id', $flightId)
        ->get();

    return response()->json($flights, 200);
    }
    public function getmyFlights()
{
    $user_Id = Auth::user()->id;

    $flights = user_flight::with('flight')
        ->where('user_id', $user_Id)
        ->get();

    return response()->json($flights, 200);
}
//      public function getmyFlights()
//     {
//         $user_Id = Auth::user()->id;
//         $flights = User::findOrfail($user_Id);
//         //  return $flights->load([
//         //     'flight',
//         //     'user_flight'
//         // ]);
//               return response()->json(
//     user_flight::with('flight')->find($user_Id),
//     200
// );
       // return response()->json($flights, 200);
   // }

    // public function addBookingstoFlight(Request $request, $flightId)
    // {
    //     $flight = Flight::findOrfail($flightId);
    //     $flight->bookings()->attach($request->booking_id);
    //     return response()->json('Booking done ,go to reserve Hotel if you want this', 200);
    // }
    ///////


    public function search(Request $request)
    {
        // التحقق من المدخلات
        $request->validate([
            'From' => 'required|string',
            'To' => 'required|string',
            'departureDate' => 'required|date',
        ]);

        // البحث عن الرحلات المطابقة
        $flights = Flight::where('From', $request->From)
            ->where('To', $request->To)
            ->whereDate('departureDate', $request->departureDate)
            ->get();


        return response()->json($flights);
    }
//     public function addBookingstoFlight(Request $request, $flightId)
//     {
//         try {
//             $user_id = Auth::user()->id;
//             $flight = Flight::findOrfail($flightId);
//             $flight->bookingSeats($request->numbers);

//             //    if (!Flight::canbooking($request->numbers)) {
//             //        // throw new \Exception("لا يوجد مقاعد.");
//             //     return response()->json([
//             //         'massage'=>'the full'
//             //     ]);}
//             if ($request->bookingStatus === 'econom') {
//             $total_price_flight = $flight->flightPriceEconom * $request->numbers;

// } elseif ($request->bookingStatus === 'vip') {

//      $total_price_flight = $flight->flightPriceVip * $request->numbers;

// } elseif ($request->bookingStatus === 'super') {

//      $total_price_flight = $flight->flightPriceSuper * $request->numbers;

// }
//             $validateData = user_flight::create([
//                 'user_id' => $user_id,
//                 'flight_id' => $flightId,
//                 'bookingStatus' => $request->bookingStatus,
//                 'numbers' => $request->numbers,
//                 'total_price_flight' => $total_price_flight,
//             ]);
//            // $user_flight = user_flight::findOrfail($user_id);
//            // $validateData['bookingDate'] = $user_flight->bookingDate;
//         //    return $user_hotel->load([
//         //         'hotel'
//         //     ]);
//         // $validateData->load('flight');
//         // return response()->json($validateData, 200);
//         return response()->json(
//     user_flight::with('flight')->find($validateData->id),
//     200
// );

//         } catch (\Exception $e) {
//             return response()->json([
//                 'error' => $e->getMessage(),
//             ], 500);
//         }
// //          return user_flight::with([
// 'flight'
//             ])
//                 ->latest()
//                 ->paginate(10);
       // return response()->json($validateData);


public function addBookingstoFlight(FlightBookingRequest $request, $flightId)
{
    try {

        $user_id = Auth::id();

        $flight = Flight::findOrFail($flightId);
        $data=$request->validated();
        $data['user_id'] = $user_id;
        $data['flight_id'] = $flightId;

        // عدد المقاعد المطلوبة
        //$flight->bookingSeats($request->numbers);

        // حساب السعر من السيرفر
        if ($request->bookingStatus === 'econom') {

            $total_price_flight =$flight->flightPriceEconom * $request->numbers;

        } elseif ($request->bookingStatus === 'vip') {

            $total_price_flight =
                $flight->flightPriceVip * $request->numbers;

        } elseif ($request->bookingStatus === 'super') {

            $total_price_flight =
                $flight->flightPriceSuper * $request->numbers;

        }
        else {

            return response()->json([
                'message' => 'نوع الحجز غير صحيح'
            ], 422);
        }
        $data['total_price_flight'] = $total_price_flight;

        // إنشاء الحجز
        $booking = user_flight::create($data);

        return response()->json(
            user_flight::with('flight')->find($booking->id),
            201
        );

    } catch (\Exception $e) {

        return response()->json([
            'error' => $e->getMessage(),
        ], 500);
    }
}
}
