import React, { useEffect, useState } from "react";

import {
  Box,
  Typography,
  Button,
  Card,
  TextField,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
} from "@mui/material";

import { Edit, Delete, Add, Upcoming } from "@mui/icons-material";

import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

const ViewEvents = () => {
  const navigate = useNavigate();
  const [events, setEvents] = useState([]);
  const [filteredEvents, setFilteredEvents] = useState([]);

  useEffect(() => {
    getAllEvents();
  }, []);

  const getAllEvents = async () => {
    try {
      let apiResponse = await axios.get(`https://event-management-system-react.onrender.com/events`);

      if (apiResponse.status == 200) {
        setEvents(apiResponse.data);
        setFilteredEvents(apiResponse.data);
      }
    } catch (error) {
      console.log(error);
      toast.error("Api calling failed");
    }
  };

  const getEventStatus = (date) => {
    const today = new Date();
    const eventDate = new Date(date);

    today.setHours(0, 0, 0, 0);
    eventDate.setHours(0, 0, 0, 0);

    if (eventDate < today) {
      return "Completed";
    } else {
      return "Upcoming";
    }
  };

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const totalEvents = events.length;

  const upcomingEvents = events.filter((event) => {
    const eventDate = new Date(event.date);
    eventDate.setHours(0, 0, 0, 0);
    return eventDate >= today;
  }).length;

  const completedEvents = events.filter((event) => {
    const eventDate = new Date(event.date);
    eventDate.setHours(0, 0, 0, 0);
    return eventDate < today;
  }).length;

  const updatestatus = async (id, newStatus) => {
    try {
      let apiResponse = await axios.patch(
        `https://event-management-system-react.onrender.com/events/${id}`,
        { status: newStatus },
      );

      if (apiResponse.status == 200) {
        let updatedEvents = events.map((event) => {
          if (event.id == id) {
            return { ...event, status: newStatus };
          }
          return event;
        });
        setEvents(updatedEvents);
        toast.success("events updated succesfully");
      }
    } catch (error) {
      console.log(error);
      toast.error("api calling failed");
    }
  };

  const deleteEvent = async (id) => {
    try {
      let apiResponse = await axios.delete(
        `https://event-management-system-react.onrender.com/events/${id}`,
      );
      toast.success("Deleted successfully");
      getAllEvents();
    } catch (error) {
      console.log(error);
      toast.error("api calling failed");
    }
  };
  const editEvent = (id) => {
    navigate(`/edit-event/${id}`);
  };

  const onSearch = (value) => {
    let filteredVal = events.filter((eachEvent) =>
      eachEvent.name.toLowerCase().includes(value.toLowerCase()),
    );

    setFilteredEvents(filteredVal);
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundColor: "white",
        p: 4,
      }}
    >
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 3,
        }}
      >
        <Box>
          <Typography variant="h4" fontWeight="bold" color="purple">
            View Events
          </Typography>

          <Typography color="text.secondary" mt={1}>
            Manage and view all your events in one place.
          </Typography>
        </Box>

        <Button
          component={Link}
          to="/add-event"
          variant="contained"
          startIcon={<Add />}
          sx={{
            backgroundColor: "purple",
          }}
        >
          Add Event
        </Button>
      </Box>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          gap: 2,
          mb: 3,
        }}
      >
        <Card
          sx={{
            p: 2,
            borderRadius: 3,
            backgroundColor: "purple",
            color: "white",
          }}
        >
          <Typography>Total Events</Typography>
          <Typography variant="h4" sx={{ fontWeight: "bold" }}>
            {totalEvents}
          </Typography>
        </Card>

        <Card
          sx={{
            p: 2,
            borderRadius: 3,
            backgroundColor: "purple",
            color: "white",
          }}
        >
          <Typography color="text.secondary">Upcoming Events</Typography>
          <Typography variant="h4" sx={{ fontWeight: "bold" }}>
            {upcomingEvents}
          </Typography>
        </Card>

        <Card
          sx={{
            p: 2,
            borderRadius: 3,
            backgroundColor: "purple",
            color: "white",
          }}
        >
          <Typography color="text.secondary">Completed Events</Typography>
          <Typography variant="h4" sx={{ fontWeight: "bold" }}>
            {completedEvents}
          </Typography>
        </Card>
      </Box>

      <Card
        sx={{
          p: 3,
          borderRadius: 3,
          boxShadow: 1,
        }}
      >
        <Typography variant="h6" fontWeight="bold" mb={2}>
          All Events
        </Typography>

        <TextField
          fullWidth
          size="small"
          placeholder="Search events..."
          onChange={(e) => onSearch(e.target.value)}
          sx={{ mb: 3 }}
        />

        <TableContainer component={Paper} elevation={0}>
          <Table>
            <TableHead>
              <TableRow sx={{ backgroundColor: "white" }}>
                <TableCell>
                  <b>ID</b>
                </TableCell>
                <TableCell>
                  <b>Event Name</b>
                </TableCell>
                <TableCell>
                  <b>Category</b>
                </TableCell>
                <TableCell>
                  <b>Date & Time</b>
                </TableCell>
                <TableCell>
                  <b>Location</b>
                </TableCell>
                <TableCell>
                  <b>Status</b>
                </TableCell>
                <TableCell>
                  <b>Actions</b>
                </TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {filteredEvents.map((event) => (
                <TableRow key={event.id}>
                  <TableCell>{event.id}</TableCell>

                  <TableCell>
                    <Typography fontWeight="medium">{event.name}</Typography>
                  </TableCell>

                  <TableCell>{event.category}</TableCell>

                  <TableCell>
                    {event.date}
                    <br />
                    {event.time}
                  </TableCell>

                  <TableCell>{event.location}</TableCell>

                  <TableCell>
                    <Chip
                      label={getEventStatus(event.date)}
                      color={
                        getEventStatus(event.date) === "Upcoming"
                          ? "success"
                          : "primary"
                      }
                    />
                  </TableCell>

                  <TableCell>
                    <Box sx={{ display: "flex", gap: 1 }}>
                      <Button
                        size="small"
                        sx={{ backgroundColor: "purple", color: "white" }}
                        startIcon={<Edit />}
                        onClick={() => editEvent(event.id)}
                      >
                        Edit
                      </Button>

                      <Button
                        size="small"
                        sx={{ color: "white", backgroundColor: "purple" }}
                        startIcon={<Delete />}
                        onClick={() => deleteEvent(event.id)}
                      >
                        Delete
                      </Button>

                      <Button
                        sx={{ backgroundColor: "blue", color: "white" }}
                        component={Link}
                        to={`/event-details/${event.id}`}
                      >
                        View Details
                      </Button>
                    </Box>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>
    </Box>
  );
};

export default ViewEvents;
