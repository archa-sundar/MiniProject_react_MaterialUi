
import React from "react";

import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import DashBoard from "./pages/DashBoard";
import AddEvent from "./pages/AddEvent";
import ViewEvent from "./pages/ViewEvent";
import EventDetails from "./pages/EventDetails";

import Header from "./components/Header";
import Footer from "./components/Footer";
import {  ToastContainer } from "react-toastify";



const App = () => {

  return (

   

      <>

        <Header />

        <Routes>

          <Route
            path="/"
            element={<DashBoard />}
          />

          <Route
            path="/add-event"
            element={<AddEvent />}
          />

          <Route
            path="/edit-event/:id"
            element={<AddEvent />}
          />

          <Route
            path="/view-events"
            element={<ViewEvent />}
          />

          <Route
            path="/event-details/:id"
            element={<EventDetails />}
          />

        </Routes>

        <Footer />
<ToastContainer />
      </>

  );

};

export default App;
