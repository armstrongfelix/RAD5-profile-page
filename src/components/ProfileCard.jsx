function ProfileCard() {
  const name = "Chukwuemeka Obi";
  const course = "Frontend Engineering";
  const city = "Lagos";
  const tuitionPaid = 150000;

  return (
    // display all four values here
    // format tuitionPaid as ₦150,000 using .toLocaleString()
    <>
      <div className="flex flex-col justify-center items-center gap-8 p-4 shadow-2xl w-fit h-fit bg-amber-200 rounded-md mx-auto my-8">
        <h2 className="text-2xl font-bold">{name}</h2>
        <div className="bg-amber-100 p-4">
          <p className="text-lg ">{course}</p>
          <p className="text-md">{city}</p>
        </div>
        <p className="text-xl font-bold">
          Tuition paid: ₦{tuitionPaid.toLocaleString()}
        </p>
      </div>
    </>
  );
}

export default ProfileCard;
