import React from 'react';
import { SimpleGrid, Text, Box } from '@chakra-ui/react';
import { motion } from 'framer-motion';
import UserCard from './UserCard';

const MotionSimpleGrid = motion(SimpleGrid);

const UserList = ({ users, onDeleteUser, onViewUser }) => {
    if (!users || users.length === 0) {
        return (
            <Box textAlign="center" py={10}>
                <Text fontSize="xl" color="gray.500">No users found.</Text>
            </Box>
        );
    }

    return (
        <MotionSimpleGrid
            columns={{ base: 1, md: 2, lg: 3 }}
            spacing={6}
            initial="hidden"
            animate="show"
            variants={{
                hidden: { opacity: 0 },
                show: {
                    opacity: 1,
                    transition: {
                        staggerChildren: 0.1
                    }
                }
            }}
        >
            {users.map(user => (
                <UserCard key={user.id} user={user} onDelete={onDeleteUser} onViewUser={onViewUser} />
            ))}
        </MotionSimpleGrid>
    );
};

export default UserList;
