import React from 'react';
import { Box, Text, Button, VStack, Heading, Badge, HStack, Avatar } from '@chakra-ui/react';
import { motion } from 'framer-motion';

const MotionBox = motion(Box);

const UserCard = ({ user, onDelete, onViewUser }) => {
    return (
        <MotionBox
            variants={{
                hidden: { opacity: 0, y: 20 },
                show: { opacity: 1, y: 0 }
            }}
            whileHover={{ y: -5, boxShadow: 'xl' }}
            transition={{ duration: 0.3 }}
            borderWidth="1px"
            borderColor="gray.100"
            borderRadius="2xl"
            overflow="hidden"
            p={6}
            bg="white"
            boxShadow="md"
            position="relative"
            cursor="pointer"

        >
            <VStack align="start" spacing={4}>
                <HStack spacing={4}>
                    <Avatar
                        name={`${user.firstName} ${user.lastName}`}
                        bg="brand.500"
                        color="white"
                        size="md"
                    />
                    <Box>
                        <Heading size="md" color="gray.800">{user.firstName} {user.lastName}</Heading>
                        <Text fontSize="xs" color="brand.600" textTransform="uppercase" letterSpacing="widest">
                            {user.company?.title || 'Developer'}
                        </Text>
                    </Box>
                </HStack>

                <Box width="full" height="1px" bg="gray.100" />

                <VStack align="start" spacing={1} width="full">
                    <HStack justify="space-between" width="full">
                        <Text fontSize="sm" color="gray.500">Company</Text>
                        <Text fontSize="sm" fontWeight="semibold" color="gray.700">
                            {user.company?.name || 'N/A'}
                        </Text>
                    </HStack>
                    <HStack justify="space-between" width="full">
                        <Text fontSize="sm" color="gray.400">Country</Text>
                        <Badge variant="subtle" colorScheme="purple">
                            {user.address?.country || 'N/A'}
                        </Badge>
                    </HStack>
                </VStack>

                <HStack width="full" spacing={2} mt={2}>
                    <Button
                        colorScheme="brand"
                        size="sm"
                        width="full"
                        variant="soft" // or 'solid' depending on preference, 'soft' usually nice for secondary
                        onClick={() => onViewUser(user)}
                        _hover={{ bg: 'brand.100', color: 'brand.900' }}
                    >
                        View Profile
                    </Button>
                    <Button
                        colorScheme="red"
                        size="sm"
                        width="full"
                        variant="ghost"
                        onClick={(e) => {
                            e.stopPropagation();
                            onDelete(user.id);
                        }}
                        _hover={{ bg: 'red.500', color: 'white' }}
                    >
                        Delete
                    </Button>
                </HStack>
            </VStack>
        </MotionBox>
    );
};

export default UserCard;
