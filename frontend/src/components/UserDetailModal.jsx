import React from 'react';
import {
    Modal,
    ModalOverlay,
    ModalContent,
    ModalHeader,
    ModalCloseButton,
    ModalBody,
    ModalFooter,
    Button,
    VStack,
    HStack,
    Text,
    Avatar,
    Box,
    Divider,
    Badge,
} from '@chakra-ui/react';

const UserDetailModal = ({ isOpen, onClose, user }) => {
    if (!user) return null;

    return (
        <Modal isOpen={isOpen} onClose={onClose} size="lg" isCentered>
            <ModalOverlay backdropFilter="blur(5px)" bg="blackAlpha.300" />
            <ModalContent borderRadius="2xl" boxShadow="2xl">
                <ModalHeader borderBottomWidth="1px" borderColor="gray.100" pb={4}>
                    <HStack spacing={4}>
                        <Avatar
                            size="lg"
                            name={`${user.firstName} ${user.lastName}`}
                            src={user.image}
                            bg="brand.500"
                            color="white"
                        />
                        <VStack align="start" spacing={0}>
                            <Text fontSize="2xl" fontWeight="bold">
                                {user.firstName} {user.lastName}
                            </Text>
                            <Text fontSize="sm" color="gray.500">
                                @{user.username || 'username'}
                            </Text>
                        </VStack>
                    </HStack>
                </ModalHeader>
                <ModalCloseButton />

                <ModalBody py={6}>
                    <VStack spacing={4} align="stretch">

                        <HStack justify="space-between" p={3} bg="gray.50" borderRadius="lg">
                            <Text fontWeight="semibold" color="gray.600">Email</Text>
                            <Text color="gray.800">{user.email ? user.email : 'N/A'}</Text>
                        </HStack>

                        <HStack justify="space-between" p={3} bg="gray.50" borderRadius="lg">
                            <Text fontWeight="semibold" color="gray.600">Phone</Text>
                            <Text color="gray.800">{user.phone ? user.phone : 'N/A'}</Text>
                        </HStack>

                        <Divider />

                        <Box>
                            <Text fontWeight="bold" mb={2} color="brand.600">Company Details</Text>
                            <VStack align="stretch" pl={2} spacing={2}>
                                <HStack>
                                    <Text color="gray.500" width="100px">Company:</Text>
                                    <Text fontWeight="medium">{user.company && user.company.name ? user.company.name : 'N/A'}</Text>
                                </HStack>
                                <HStack>
                                    <Text color="gray.500" width="100px">Title:</Text>
                                    <Text fontWeight="medium">{user.company && user.company.title ? user.company.title : 'N/A'}</Text>
                                </HStack>
                                <HStack>
                                    <Text color="gray.500" width="100px">Department:</Text>
                                    <Badge colorScheme="blue">{user.company && user.company.department ? user.company.department : 'N/A'}</Badge>
                                </HStack>
                            </VStack>
                        </Box>

                        <Divider />

                        <Box>
                            <Text fontWeight="bold" mb={2} color="brand.600">Address</Text>
                            <Text color="gray.700">
                                {user.address && user.address.address && user.address.city && user.address.state ? `${user.address?.address}, ${user.address?.city}, ${user.address?.state}` : 'N/A'}
                            </Text>
                        </Box>

                    </VStack>
                </ModalBody>

                <ModalFooter bg="gray.50" borderBottomRadius="2xl">
                    <Button colorScheme="brand" mr={3} onClick={onClose}>
                        Close
                    </Button>
                </ModalFooter>
            </ModalContent>
        </Modal>
    );
};

export default UserDetailModal;
