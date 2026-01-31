import React, { useState, useEffect } from "react";
import {
  Box,
  Heading,

  Flex,
  SimpleGrid,
} from "@chakra-ui/react";
import { useDispatch, useSelector } from 'react-redux';
import { fetchUsersAsync, addUser, deleteUser } from './store/userSlice';

import UserList from "./components/UserList";
import UserSkeleton from "./components/UserSkeleton";
import SearchBar from "./components/SearchBar";
import ActionButtons from "./components/ActionButtons";
import Pagination from "./components/Pagination";
import UserDetailModal from "./components/UserDetailModal";
import useDebounce from "./hooks/useDebounce";
import useToastNotification from "./hooks/useToastNotification";
import { useDisclosure } from '@chakra-ui/react';



function App() {
  const dispatch = useDispatch();
  const { users, status, error } = useSelector((state) => state.users);

  const [searchTerm, setSearchTerm] = useState("");
  const { showSuccess, showError, showInfo } = useToastNotification();

  const isLoading = status === 'loading';



  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchUsersAsync())
        .unwrap()
        .then(() => {
          showSuccess("Users loaded.");
        })
        .catch((err) => {
          showError("Error fetching users.", err.message);
        });
    }
  }, [status, dispatch, showSuccess, showError]);

  const handleRefresh = () => {
    //  use redux fetchUsersAsync
    dispatch(fetchUsersAsync())
      .unwrap()
      .then(() => {
        showSuccess("Users refreshed.");
      });
  };

  const handleDeleteUser = (id) => {
    dispatch(deleteUser(id));
    showInfo("User deleted.");
  };

  const handleAddUser = () => {
    const newUser = {
      id: Date.now(),
      firstName: "Manimohan",
      lastName: "R",
      email: "manimohanr@avivo.com",
      phone: "8344166943",
      department: "Frontend",
      company: {
        name: "Avivo",
        title: "Frontend Developer",
      },
      address: {
        country: "India",
      },
    };

    dispatch(addUser(newUser));
    showSuccess("User added.");
  };


  // Search and Debounce
  const debouncedSearchTerm = useDebounce(searchTerm, 300);

  const filteredUsers = users.filter((user) => {
    const term = debouncedSearchTerm.toLowerCase();
    const fullName = `${user.firstName} ${user.lastName}`.toLowerCase();
    const company = user.company?.name?.toLowerCase() || "";
    const role = user.company?.title?.toLowerCase() || "";
    const country = user.address?.country?.toLowerCase() || "";

    return (
      fullName.includes(term) ||
      company.includes(term) ||
      role.includes(term) ||
      country.includes(term)
    );
  });

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 9;

  // Reset pagination when search changes
  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearchTerm]);

  const totalPages = Math.ceil(filteredUsers.length / ITEMS_PER_PAGE);

  const currentUsers = filteredUsers.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage((prev) => prev + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage((prev) => prev - 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  // Modal State
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [selectedUser, setSelectedUser] = useState(null);

  const handleViewUser = (user) => {
    setSelectedUser(user);
    onOpen();
  };

  if (status === 'failed') {
    return <Box p={4} color="red.500">Error: {error}</Box>
  }

  return (
    <Box p={4}>
      {/* Header */}
      <Box
        position="sticky"
        top={4}
        zIndex={10}
        mb={10}
        borderRadius="2xl"
        bg="rgba(255, 255, 255, 0.8)"
        backdropFilter="blur(20px)"
        border="1px solid rgba(0, 0, 0, 0.05)"
        boxShadow="sm"
        p={4}
      >
        <Flex
          direction={{ base: "column", md: "row" }}
          justify="space-between"
          align="center"
          gap={4}
        >
          <Heading
            size="xl"
            bgGradient="linear(to-r, brand.600, purple.600)"
            bgClip="text"
          >
            User Details
          </Heading>

          <ActionButtons
            onAddUser={handleAddUser}
            onRefresh={handleRefresh}
            isLoading={isLoading}
          />
        </Flex>
      </Box>

      {/* Search  */}
      <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

      {/* below Content Loader implemnet */}
      {isLoading && users.length === 0 ? (
        <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={6}>
          {[...Array(6)].map((_, i) => (
            <UserSkeleton key={i} />
          ))}
        </SimpleGrid>
      ) : (
        <>
          <UserList users={currentUsers} onDeleteUser={handleDeleteUser} onViewUser={handleViewUser} />

          {/* Pagination Controls */}

          {/* Pagination Controls */}
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onNext={handleNextPage}
            onPrev={handlePrevPage}
          />
        </>
      )}

      {/* User Detail Modal */}
      <UserDetailModal
        isOpen={isOpen}
        onClose={onClose}
        user={selectedUser}
      />
    </Box>
  );
}

export default App;
