import React, { useEffect, useState } from "react";
import { Box, Typography, Button, Paper, Divider } from "@mui/material";

import { FaArrowLeft } from "react-icons/fa";
import { SlCalender } from "react-icons/sl";
import { IoIosTime } from "react-icons/io";
import { IoLocation } from "react-icons/io5";
import { BiSolidCategory } from "react-icons/bi";
import { MdDelete } from "react-icons/md";
import { MdEdit } from "react-icons/md";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate, useParams } from "react-router-dom";

const EventDetails = () => {
  const navigate = useNavigate();
  const [events, setEvents] = useState({});
  const { id } = useParams();
  useEffect(() => {
    getAllEvents();
  }, [id]);

  const getAllEvents = async () => {
    try {
      let apiResponse = await axios.get(`https://event-management-system-react.onrender.com/events/${id}`);

      if (apiResponse.status == 200) {
        setEvents(apiResponse.data);
      }
    } catch (error) {
      console.log(error);
      toast.error("Api calling failed");
    }
  };
  return (
    <Box
      sx={{
        backgroundColor: "white",
        p: 3,
      }}
    >
      <Box sx={{ maxWidth: "1000px", mx: "auto" }}>
        <Button
          startIcon={<FaArrowLeft />}
          onClick={() => navigate("/view-events")}
        >
          Back to Events
        </Button>

        <Typography
          variant="h4"
          sx={{ fontWeight: "bold", color: "purple", mb: 1 }}
        >
          Event Details
        </Typography>

        <Typography sx={{ color: "purple", mb: 2 }}>
          View complete information about your event.
        </Typography>

        <Paper
          sx={{
            borderRadius: 4,
            boxShadow: "2",
          }}
        >
          <Box
            sx={{
              background: "Purple",
              color: "white",
              p: 5,
            }}
          >
            <Typography variant="h6">EVENT INFORMATION</Typography>

            <Typography variant="h3" sx={{ fontWeight: "bold", mt: 1 }}>
              {events.name}
            </Typography>

            <Typography sx={{ mt: 1, opacity: 1 }}>
              {events.description}
            </Typography>

            <Button
              sx={{
                mt: 2,
                backgroundColor: "white",
                color: "green",
                fontWeight: "bold",
              }}
            >
              UPCOMING
            </Button>
          </Box>

          <Box sx={{ p: 4 }}>
            <Typography variant="h6" sx={{ fontWeight: "bold", mb: 3 }}>
              Event Overview
            </Typography>

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 3,
              }}
            >
              <Paper sx={{ p: 3, backgroundColor: "white", borderRadius: 3 }}>
                <SlCalender />
                <Typography sx={{ color: "black", mt: 1 }}>
                  Event Date
                </Typography>
                <Typography fontWeight="bold">{events.date}</Typography>
              </Paper>

              <Paper sx={{ p: 3, backgroundColor: "white", borderRadius: 3 }}>
                <IoIosTime sx={{ color: "purple", fontSize: 32 }} />
                <Typography sx={{ color: "black", mt: 1 }}>
                  Event Time
                </Typography>
                <Typography fontWeight="bold">{events.time}</Typography>
              </Paper>

              <Paper sx={{ p: 3, backgroundColor: "white", borderRadius: 3 }}>
                <IoLocation />
                <Typography sx={{ color: "black", mt: 1 }}>Venue</Typography>
                <Typography fontWeight="bold">{events.location}</Typography>
              </Paper>

              <Paper sx={{ p: 3, backgroundColor: "white", borderRadius: 3 }}>
                <BiSolidCategory />
                <Typography sx={{ color: "black", mt: 1 }}>Category</Typography>
                <Typography fontWeight="bold">{events.category}</Typography>
              </Paper>
            </Box>

            <Box>
              <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                About This Event
              </Typography>
            </Box>

            <Typography
              color="black"
              sx={{ lineHeight: 2, p: 3, borderRadius: 2 }}
            >
              {events.description}
            </Typography>

            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",

                gap: 2,
                mt: 4,
              }}
            >
              
            </Box>
          </Box>
        </Paper>
      </Box>
    </Box>
  );
};

export default EventDetails;
