import React from 'react';
import { Box, VStack, HStack, Skeleton, SkeletonCircle, SkeletonText } from '@chakra-ui/react';

const UserSkeleton = () => {
    return (
        <Box
            borderWidth="1px"
            borderColor="gray.100"
            borderRadius="2xl"
            overflow="hidden"
            p={6}
            bg="white"
            boxShadow="md"
        >
            <VStack align="start" spacing={4}>
                <HStack spacing={4} width="full">
                    <SkeletonCircle size="12" startColor="gray.100" endColor="gray.300" />
                    <Box flex="1">
                        <Skeleton height="20px" width="70%" mb={2} startColor="gray.100" endColor="gray.300" />
                        <Skeleton height="12px" width="40%" startColor="gray.100" endColor="gray.300" />
                    </Box>
                </HStack>

                <Box width="full" height="1px" bg="whiteAlpha.100" />

                <VStack align="start" spacing={3} width="full">
                    <HStack justify="space-between" width="full">
                        <Skeleton height="14px" width="20%" startColor="gray.100" endColor="gray.300" />
                        <Skeleton height="14px" width="40%" startColor="gray.100" endColor="gray.300" />
                    </HStack>
                    <HStack justify="space-between" width="full">
                        <Skeleton height="14px" width="20%" startColor="gray.100" endColor="gray.300" />
                        <Skeleton height="16px" width="30%" borderRadius="md" startColor="gray.100" endColor="gray.300" />
                    </HStack>
                </VStack>

                <Skeleton height="32px" width="full" mt={2} borderRadius="full" startColor="gray.100" endColor="gray.300" />
            </VStack>
        </Box>
    );
};

export default UserSkeleton;
