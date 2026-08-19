<?php

namespace App\Http\Controllers;

use App\Http\Requests\StorePaymentRequest;
use App\Models\Flight;
use App\Models\Hotel;
use App\Models\Payment;
use App\Models\user_car;
use App\Models\user_flight;
use App\Models\user_hotel;
use App\Models\user_tour;
use App\Models\Wallet;
use App\Notifications\FlightNotification;
use App\Notifications\HotelNotification;
use App\Notifications\PayNotification;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Notification;

class PaymentController extends Controller
{
    //
    // public function show($id){

    //     $payment=Payment::where('user_id',$id)->firstOrfail();
    //     return response()->json(['the required payment:'=>$payment], 200);
    // }
    // public function store(StorePaymentRequest $request)
    // {
    //  $payment=Payment::create($request->validated());
    //  return response()->json([
    //     'message:'=>'paaymeny done successfully.',
    //     'payment:'=>$payment,]);
    // }
//     public function plus($user_id){
//       //  $user_id=Auth::user()->id;
//         $flights = user_flight::where('user_id', $user_id)->get();
//         $total_price_flight = 0;

    //         for ($i = 0; $i < count($flights); $i++) {
//         $total_price_flight += $flights[$i]->total_price_flight;
//     }
//      $hotels = user_hotel::where('user_id', $user_id)->get();
//         $total_price_hotel = 0;

    //         for ($i = 0; $i < count($hotels); $i++) {
//         $total_price_hotel += $hotels[$i]->total_price_hotel;
//     }
//      $tours = user_tour::where('user_id', $user_id)->get();
//         $total_price_tour = 0;
//         for ($i = 0; $i < count($tours); $i++) {
//         $total_price_tour += $tours[$i]->total_price_tour;
//     }
//     $total_price=$total_price_flight+$total_price_hotel+$total_price_tour;
//     // $paymants=Payment::create([
//     //     'user_id'=>$user_id,
//     //     'total_price_fligth'=>$total_price_flight,
//     //     'total_price_hotel'=>$total_price_hotel,
//     //     'total_price_tour'=>$total_price_tour,
//     //     'total_price'=>$total_price]);

    // return response()->json($total_price);
// }
    public function getPayments()
    {
        try {
            $user_id = Auth::user()->id;
            $flights = user_flight::where('user_id', $user_id)->get();
            $total_price_flight = 0;

            for ($i = 0; $i < count($flights); $i++) {
                $total_price_flight += $flights[$i]->total_price_flight;
            }
            $hotels = user_hotel::where('user_id', $user_id)->get();
            $total_price_hotel = 0;

            for ($i = 0; $i < count($hotels); $i++) {
                $total_price_hotel += $hotels[$i]->total_price_hotel;
            }
            $tours = user_tour::where('user_id', $user_id)->get();
            $total_price_tour = 0;

            for ($i = 0; $i < count($tours); $i++) {
                $total_price_tour += $tours[$i]->total_price_tour;
            }
            $total_price = $total_price_flight + $total_price_hotel + $total_price_tour;
            // $paymants=Payment::create([
            //     'user_id'=>$user_id,
            //     'total_price_fligth'=>$total_price_flight,
            //     'total_price_hotel'=>$total_price_hotel,
            //     'total_price_tour'=>$total_price_tour,
            //     'total_price'=>$total_price]);

            return response()->json([
                'user_id' => $user_id,
                'total_price_fligth' => $total_price_flight,
                'total_price_hotel' => $total_price_hotel,
                'total_price_tour' => $total_price_tour,
                'total_price' => $total_price
            ]);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 400);
        }
    }
    public function plus()
    {
        try {
            $user_id = Auth::user()->id;
            $wallet = Wallet::findOrFail($user_id);
            $flights = user_flight::where('user_id', $user_id)->get();
            $total_price_flight = 0;

            for ($i = 0; $i < count($flights); $i++) {
                $total_price_flight += $flights[$i]->total_price_flight;
            }
            $hotels = user_hotel::where('user_id', $user_id)->get();
            $total_price_hotel = 0;

            for ($i = 0; $i < count($hotels); $i++) {
                $total_price_hotel += $hotels[$i]->total_price_hotel;
            }
            $tours = user_tour::where('user_id', $user_id)->get();
            $total_price_tour = 0;

            for ($i = 0; $i < count($tours); $i++) {
                $total_price_tour += $tours[$i]->total_price_tour;
            }
            $total_price = $total_price_flight + $total_price_hotel + $total_price_tour;
            $paymants = Payment::create([
                'user_id' => $user_id,
                'total_price_fligth' => $total_price_flight,
                'total_price_hotel' => $total_price_hotel,
                'total_price_tour' => $total_price_tour,
                'total_price' => $total_price
            ]);

            return response()->json([$paymants, 'balance' => $wallet->balance], 200);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 400);
        }
    }
    public function payflight($user_flight_id)
    {
        try {
            $user_id = Auth::user()->id;
            $wallet = Wallet::where('user_id', $user_id)->firstOrFail();
           // $wallet = Wallet::findOrFail($user_id);
            //$pay=Payment::findOrFail($user_id);
            $flight = user_flight::where('id', $user_flight_id)
                ->where('user_id', $user_id)
                ->firstOrFail();
                 $flight1 = Flight::where('id', $flight->flight_id)
                ->firstOrFail();
            //$total_price=$this->plus($user_id);
            if ($flight->payment_status === 'paid') {
                return response()->json([
                    'message' => 'هذا الحجز تم دفعه مسبقاً'
                ], 400);
            }
            //$total_price = $this->plus($user_id);
            //      $total_price = 0;

            //      for ($i = 0; $i < count($pay); $i++) {

            //     $total_price += $pay->total_price;
            //  }

            $wallet->pay($flight->total_price_flight);
            //       $flight->update([
            //     'payment_status' => 'paid',
            // ]);
            $flight->payment_status = 'paid';
            $flight->save();
            $flight1->bookingSeats($flight->numbers);
            $user = Auth::user();
            Notification::send($user, new FlightNotification($flight));
            // $userss=User::;
            //  Notification::send($user_id,new PayNotification($total_price));
            return response()->json([$flight, 'balance' => $wallet->balance], 200);

        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 400);
        }
    }
    public function payhotel($user_hotel_id)
    {
        try {
            $user_id = Auth::user()->id;
            $wallet = Wallet::where('user_id', $user_id)->firstOrFail();
           // $wallet = Wallet::findOrFail($user_id);
            //$pay=Payment::findOrFail($user_id);
            $hotel = user_hotel::where('id', $user_hotel_id)
                ->where('user_id', $user_id)
                ->firstOrFail();
                $hotel1 = Hotel::where('id', $hotel->hotel_id)
                ->firstOrFail();
            //$total_price=$this->plus($user_id);
            if ($hotel->payment_status === 'paid') {
                return response()->json([
                    'message' => 'هذا الحجز تم دفعه مسبقاً'
                ], 400);
            }
            //$total_price = $this->plus($user_id);
            //      $total_price = 0;

            //      for ($i = 0; $i < count($pay); $i++) {

            //     $total_price += $pay->total_price;
            //  }

            $wallet->pay($hotel->total_price_hotel);
            //       $flight->update([
            //     'payment_status' => 'paid',
            // ]);
            $hotel->payment_status = 'paid';
            $hotel->save();
            $hotel1->bookingRooms($hotel->numberOfRooms);

            $user = Auth::user();
            Notification::send($user, new HotelNotification($hotel));
            // $userss=User::;
            //  Notification::send($user_id,new PayNotification($total_price));
            return response()->json([$hotel, 'balance' => $wallet->balance], 200);

        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 400);
        }
    }
    public function paytour($user_tour_id)
    {
        try {
            $user_id = Auth::user()->id;
            $wallet = Wallet::where('user_id', $user_id)->firstOrFail();
            //$wallet = Wallet::findOrFail($user_id);
            //$pay=Payment::findOrFail($user_id);
            $tour = user_tour::where('id', $user_tour_id)
                ->where('user_id', $user_id)
                ->firstOrFail();
            //$total_price=$this->plus($user_id);
            if ($tour->payment_status === 'paid') {
                return response()->json([
                    'message' => 'هذا الحجز تم دفعه مسبقاً'
                ], 400);
            }
            //$total_price = $this->plus($user_id);
            //      $total_price = 0;

            //      for ($i = 0; $i < count($pay); $i++) {

            //     $total_price += $pay->total_price;
            //  }

            $wallet->pay($tour->total_price_tour);
            //       $flight->update([
            //     'payment_status' => 'paid',
            // ]);
            $tour->payment_status = 'paid';
            $tour->save();
            $user = Auth::user();
            Notification::send($user, new PayNotification($tour));
            // $userss=User::;
            //  Notification::send($user_id,new PayNotification($total_price));
            return response()->json([$tour, 'balance' => $wallet->balance], 200);

        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 400);
        }
    }
    //  public function pay($paymant_id)
//     {
//         try{
//         $user_id= Auth::user()->id;
//         $wallet=Wallet::findOrFail($user_id);
//         //$pay=Payment::findOrFail($user_id);
//        $pay = Payment::where('id', $paymant_id)
//        ->where('user_id', $user_id)
//        ->firstOrFail();
//      //$total_price=$this->plus($user_id);
//      if ($pay->payment_status === 'paid') {
//         return response()->json([
//             'message' => 'هذا الحجز تم دفعه مسبقاً'
//         ], 400);
//     }
//      //$total_price = $this->plus($user_id);
//     //      $total_price = 0;

    //     //      for ($i = 0; $i < count($pay); $i++) {

    //     //     $total_price += $pay->total_price;
//     //  }

    //          $wallet->pay($pay->total_price);
//           $pay->update([
//         'payment_status' => 'paid',
//     ]);
//         // $userss=User::;
//       //  Notification::send($user_id,new PayNotification($total_price));
//            return response()->json([$pay,'balance' => $wallet->balance], 200);

    //         } catch (\Exception $e) {
//             return response()->json(['error' => $e->getMessage()], 400);
//         }
//     }
    //  public function destroy($id)
    // {
    //     try {
    //         $pay = Payment::findOrfail($id);


    //         $pay->delete();
    //         return response()->json(null, 204);
    //     } catch (Exception) {
    //         return response()->json(['message' => ' is not existed'], 404);
    //     }
    // }



}
