<?php

namespace App\Http\Controllers;

use App\Models\Tour;
use App\Models\user_flight;
use App\Models\user_hotel;
use App\Models\user_tour;
use App\Models\Wallet;
use App\Notifications\UserNotification;
use Illuminate\Http\Request;
use App\Models\User;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Notification;

class UserController extends Controller
{
    public function register(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:90',
            'email' => 'required|string|email|max:255|unique:users,email',
            'password' => 'required|string|min:8',
            'role' => 'required|in:admin,user,touristguide',

        ]);
        $user = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => Hash::make($request->password),
            'role' => 'user',

        ]);


        return response()->json([
            'message:' => 'User registered successfully',
            'User' => $user
        ], 200);
    }
    public function login(Request $request)
    {
        $request->validate([

            'email' => 'required|string|email',
            'password' => 'required|string'
        ]);
        if (!Auth::attempt($request->only('email', 'password')))
            return response()->json([
                'message:' => 'invalid email or password',

            ], 401);
        $user = User::where('email', $request->email)->FirstOrFail();


        $token = $user->createToken('auth_Token')->plainTextToken;
        //     $user1=Auth::user();
        //    $user_id= $user1->id;
        //     Wallet::create([$user_id]);

        return response()->json([
            'message:' => 'Login Successfully',
            'User:' => $user,
            "Token:" => $token
        ], 201);

    }
    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();
        return response()->json(['message:' => 'Logout Successfully']);
    }
    public function getnotifications()
    {
        $notifications = auth()->user()->notifications;
        return response()->json([$notifications, 200]);
    }
    public function markAsRead($notifications)
    {
        $notifications = auth()->user()->notifications()->findOrFail($notifications);
        $notifications->markAsRead();
        return response()->json(["marked as read", 200]);
    }
    public function getUnreadNotifications()
    {
        $user = Auth::user();

        $notifications = $user->unreadNotifications;

        return response()->json([
            'notifications' => $notifications,
            'count' => $notifications->count(),
        ], 200);
    }
    public function getReadNotifications()
    {
        $user = Auth::user();

        $notifications = $user->readNotifications;

        return response()->json([
            'notifications' => $notifications,
            'count' => $notifications->count(),
        ], 200);
    }






    public function getProfile()
    {
        $user_id = Auth::user()->id;
        $profile = User::find($user_id)->profile;
        return response()->json($profile, 200);
    }


    public function getUserTours()
    {
        $id = Auth::user()->id;
        $tours = User::findOrFail($id)->tours;
        //return response()->json($tours, 200);
        return $tours->load([
            'destinations',
            'offers',
        ]);
    }
    //////
    public function MyTours($user_id)
    {
        //$user_id = Auth::user()->id;
        $tours = User::findOrFail($user_id)->tours;
        // $tours = Tour::findOrFail($user_tours)->tours;
        // return response()->json($user_tours, 200);
        return $tours->load([
            'destinations',
            'offers',
        ]);


    }
    public function getMyTours($user_id)
    {
        //$user_id = Auth::user()->id;
        $tours = user_::find($user_id)->tours;
        // return $tours->load([
        //     'destinations',
        //     'offers',
        // ]);
        return response()->json($tours, 200);
    }
    ///////
    public function addToursToUser(Request $request)
    {
        $user_id = Auth::user()->id;
        $user = User::findOrfail($user_id);
        $user->tours()->attach($request->tour_id);
        return response()->json('Tour add successfuly', 200);
    }
    public function addToursToAllUser()
    {
        $alltours = Tour::all();

        $users = User::all();

        foreach ($users as $user) {
            foreach ($alltours as $tour) {
                $user->tours()->attach($tour->id);
            }
        }
        return response()->json(['message' => 'done']);
    }


}
