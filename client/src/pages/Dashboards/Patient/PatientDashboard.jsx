import axios from "axios";
import React, { useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";


function PatientDashboard() {
  const navigate = useNavigate();
  const donors = useSelector((state) => state.loginLogoutSlice.patientData.donorsForPatient);
  const patientName = useSelector((state) => state.loginLogoutSlice.name) || "Patient";
  const {
    totalPages,
    totalDonors,
    totalCompatibleDonors,
    totalEligibleDonors,
  } = useSelector((state) => state.loginLogoutSlice.patientData);

  const {
    bloodGroup,
    city
  } = useSelector((state) => state.loginLogoutSlice)
  const [pageNumber,setPageNum] = useState(1)

    // Handling data from Api
    const [flaq,setFlaq] = useState(false);
    const [donorsFromApi, setDonors] = useState([]);
    const [loading, setLoading] = useState(false);

  const fetchSpecificDonors = async(obj,page) => {
    try {
      console.log("page number current",pageNumber)
      setLoading(true);
      const res = await axios.post(`http://localhost:5000/api/donors/nearest/byzipcode?page=${page}`, obj);

      const donorsFromApi = res.data.donors;

      setDonors(donorsFromApi);
    } catch (error) {
      console.error("Failed to fetch compatible donors:", error);
      navigate('compatible-search');
    } finally{
      setLoading(false);
      setFlaq(true)
    }
  }

  const handlePrevBtn = () => {
    console.log("Heloo");
    if (pageNumber > 1) {
      const obj = { bloodGroup, city };
      fetchSpecificDonors(obj, pageNumber - 1);
      setPageNum((prev) => prev - 1);
    }
  };

  const handleNextBtn = () => {
    if (pageNumber < totalPages) {
      const obj = { bloodGroup, city };
      fetchSpecificDonors(obj, pageNumber + 1);
      setPageNum((prev) => prev + 1);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[80vh] bg-gray-100">
        <div className="flex flex-col items-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-blue-500 border-solid mb-4"></div>
          <h1 className="text-xl font-semibold text-blue-700 animate-pulse">
            Loading, please wait...
          </h1>
        </div>
      </div>
    );
  }
  

  return (
    <section className="min-h-screen bg-blue-700 text-white">
      <div className="mx-auto rounded-xl p-8 shadow-lg bg-blue-800 bg-opacity-40">
        <h1 className="text-2xl font-bold mb-4 bg-red-600 mt-12 px-4 py-2 rounded inline-block">
          Welcome, {patientName}
        </h1>
        <p>This is your personal patient dashboard.</p>
        <p className="text-lg mb-6">
          View nearby compatible blood donors based on your blood group and location.
        </p>

        {/* Patient Info */}
        <div className="mb-4 text-white text-lg font-semibold">
          Blood Group: <span className="text-yellow-300">{bloodGroup}</span> | City: <span className="text-yellow-300">{city}</span>
        </div>

        {/* Stats */}
        <div className="flex flex-wrap justify-center gap-6 mb-8">
          <div className="bg-white text-black rounded-lg px-6 py-3 shadow font-semibold">
            🩸 Total Donors Found: {totalDonors || donors.length}
          </div>
          <div className="bg-white text-black rounded-lg px-6 py-3 shadow font-semibold">
            🩸 Total Compatible Donors: {totalCompatibleDonors || donors.length}
          </div>
          <div className="bg-white text-black rounded-lg px-6 py-3 shadow font-semibold">
            🟢 Available to Donate: {totalEligibleDonors || donors.length}
          </div>
          <button className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded font-semibold">
            Post Blood Requirement
          </button>
        </div>

        {/* Donor Cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 mb-8">
          {(flaq ? donorsFromApi : donors).map((donor, index) => (
            <div
              key={index}
              className="bg-gray-900 rounded-lg shadow-lg p-6 text-center text-white"
            >
              <img
                src={`https://api.dicebear.com/8.x/thumbs/svg?seed=${donor.name.split(" ")[0]}`}
                alt="Donor"
                className="w-24 h-24 rounded-full mx-auto mb-4 border-4 border-blue-500"
              />
              <div className="flex items-center justify-center space-x-2 mb-1">
                <span className="text-xl font-semibold">{donor.name}</span>
                <span
                  className="w-3 h-3 rounded-full bg-green-400"
                  title="Available"
                ></span>
              </div>
              <p className="text-gray-400">
                {donor.bloodGroup} • {donor.city}
              </p>
              <p className="text-sm mt-1">📞 {donor.phone}</p>
              <p className="text-sm mt-1">🩸 Donations: {donor.donationCount}</p>
              <p className="text-sm">
                📅 Last Donation: {new Date(donor.lastDonationDate).toLocaleDateString()}
              </p>
              <div className="mt-4 flex justify-center space-x-4">
                  <button className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded font-medium">
                    Request
                  </button>
                  <button className="bg-gray-800 hover:bg-gray-700 text-white px-4 py-2 rounded font-medium">
                    Message
                  </button>
                </div>
            </div>
          ))}
        </div>

        {/* Pagination Controls */}
        <div className="flex justify-center items-center space-x-4">
          <button className="bg-white text-blue-800 font-semibold px-4 py-2 rounded hover:bg-gray-200"
            disabled={pageNumber === 1}
            onClick={handlePrevBtn}
          >
            Prev
          </button>
          <span className="text-white font-semibold" >
            Page {pageNumber} of {totalPages}
          </span>
          <button className="bg-white text-blue-800 font-semibold px-4 py-2 rounded hover:bg-gray-200"
            disabled={pageNumber === totalPages}
            onClick={handleNextBtn}
          >
            Next
          </button>
        </div>
      </div>
    </section>
  );
}

export default PatientDashboard;
