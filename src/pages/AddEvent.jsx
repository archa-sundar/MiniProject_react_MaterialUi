import React, { useEffect, useState } from "react";

import {
  Box,
  Typography,
  TextField,
  Button,
  MenuItem,
  Card,
  Grid,
} from "@mui/material";

import { Link, useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

const AddEvent = () => {
  const navigate = useNavigate();
  const [eventData, setEventData] = useState({
    name: "",
    category: "",
    date: "",
    time: "",
    location: "",
    organiser: "",
    description: "",
  });
  const { id } = useParams();
  useEffect(() => {
    if (id) {
      getEvent();
    }
  }, [id]);
  const getEvent = async () => {
    try {
      let apiResponse = await axios.get(`https://event-management-system-react.onrender.com/events/${id}`);
      setEventData(apiResponse.data);
    } catch (error) {
      console.log(error);
      toast.error("api calling failed");
    }
  };

  const updateEvent = (e) => {
    setEventData({ ...eventData, [e.target.name]: e.target.value });
  };

  const createEvent = async () => {
    try {
      let apiResponse = await axios.post(
        `https://event-management-system-react.onrender.com/events`,
        eventData,
      );

      if (apiResponse.status == 201) {
        toast.success("event created succesfully");
        navigate("/view-events");
      }
    } catch (error) {
      console.log(error);
      toast.error("api calling failed");
    }
  };
  const editEvent = async () => {
    try {
      let apiResponse = await axios.put(
        `https://event-management-system-react.onrender.com/events/${id}`,
        eventData,
      );
      setEventData(apiResponse.data);
      toast.success("Updated Succesfully");
      navigate("/view-events");
    } catch (error) {
      console.log(error);
      toast.error("api calling failed");
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundColor: "white",
        p: 4,
      }}
    >
      <Typography
        variant="h4"
        sx={{ fontWeight: "bold", color: "purple", textAlign: "center", mb: 1 }}
      >
        Create New Event
      </Typography>
      <Typography sx={{ color: "purple", textAlign: "center", mb: 4 }}>
        Add all the necessary information about your event.
      </Typography>

      {/* Form Card */}

      <Card
        sx={{
          maxWidth: 850,
          mx: "auto",
          p: 4,
          borderRadius: 3,
          boxShadow: 3,
        }}
      >
        <Typography variant="h6" fontWeight="bold" color="purple" mb={3}>
          Event Information
        </Typography>

        <Grid container spacing={3}>
          <Grid xs={12} sm={6}>
            <TextField
              fullWidth
              name="name"
              label="name"
              placeholder="Enter event name"
              value={eventData.name}
              onChange={updateEvent}
              sx={{ width: "600px" }}
            />
            <br />
          </Grid>

          <Grid xs={12} sm={6}>
            <TextField
              select
              fullWidth
              name="category"
              label="category"
              value={eventData.category}
              onChange={updateEvent}
              sx={{ width: "100px" }}
            >
              <MenuItem value="Conference">Conference</MenuItem>
              <MenuItem value="Workshop">Workshop</MenuItem>
              <MenuItem value="Concert">Concert</MenuItem>
              <MenuItem value="Festival">Festival</MenuItem>
              <MenuItem value="Sports">Sports</MenuItem>
              <MenuItem value="Other">Other</MenuItem>
            </TextField>
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              name="date"
              label="date"
              placeholder="dd-mm-yyyy"
              value={eventData.date}
              onChange={updateEvent}
              sx={{ width: "400px" }}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              name="time"
              label="time"
              placeholder="hr:mm am/pm"
              value={eventData.time}
              onChange={updateEvent}
              sx={{ width: "400px" }}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              name="location"
              label="location"
              placeholder="Enter event location"
              value={eventData.location}
              onChange={updateEvent}
              sx={{ width: "400px" }}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              name="organiser"
              label="organiser"
              placeholder="Enter organizer name"
              value={eventData.organiser}
              onChange={updateEvent}
              sx={{ width: "400px" }}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              multiline
              rows={4}
              name="description"
              label="description"
              placeholder="Write about your event..."
              value={eventData.description}
              onChange={updateEvent}
              sx={{ width: "800px" }}
            />
          </Grid>
        </Grid>

        <Box
          sx={{
            display: "flex",
            justifyContent: "flex-end",
            gap: 2,
            mt: 4,
          }}
        >
          <Button
            component={Link}
            to="/"
            variant="outlined"
            sx={{
              color: "purple",
              borderColor: "purple",
              px: 4,
            }}
          >
            Cancel
          </Button>

          <Button
            variant="contained"
            onClick={id ? editEvent : createEvent}
            sx={{
              backgroundColor: "purple",
              px: 4,
            }}
          >
            {id ? "Update Event" : "Create Event"}
          </Button>
        </Box>
      </Card>
    </Box>
  );
};

export default AddEvent;
