function ReservationCard({ reservation, onCancel }) {
     const statusColors = {
       PENDING: 'bg-yellow-100 text-yellow-800',
       CONFIRMED: 'bg-green-100 text-green-800',
       CANCELLED: 'bg-red-100 text-red-800',
     };

     return (
       <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl p-6 hover:shadow-2xl transition-all duration-300">
         <div className="flex justify-between items-start">
           <div>
             <h3 className="text-xl font-semibold text-gray-900 dark:text-white">{reservation.restaurant_name}</h3>
             <p className="text-gray-600 dark:text-gray-300 mt-2">
               <span className="font-medium">Date:</span> {reservation.reservation_date}
             </p>
             <p className="text-gray-600 dark:text-gray-300">
               <span className="font-medium">Time:</span> {reservation.reservation_time}
             </p>
             <p className="text-gray-600 dark:text-gray-300">
               <span className="font-medium">Party Size:</span> {reservation.party_size}
             </p>
           </div>
           <span className={`px-3 py-1 rounded-full text-sm font-medium ${statusColors[reservation.status]}`}>
             {reservation.status}
           </span>
         </div>
         {reservation.status !== 'CANCELLED' && (
           <button
             className="mt-4 w-full bg-red-500 text-white py-2 px-4 rounded-lg hover:bg-red-600 transition-colors font-semibold"
             onClick={() => onCancel(reservation.id)}
           >
             Cancel Reservation
           </button>
         )}
       </div>
     );
   }

   export default ReservationCard;