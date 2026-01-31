import React from 'react';
import { Flex, Button, Box } from '@chakra-ui/react';

const Pagination = ({ currentPage, totalPages, onNext, onPrev }) => {
    if (totalPages <= 1) return null;

    return (
        <Flex justify="center" mt={8} align="center" gap={4}>
            <Button
                onClick={onPrev}
                isDisabled={currentPage === 1}
                variant="ghost"
            >
                Previous
            </Button>
            <Box fontWeight="bold" color="gray.600">
                Page {currentPage} of {totalPages}
            </Box>
            <Button
                onClick={onNext}
                isDisabled={currentPage === totalPages}
                variant="ghost"
            >
                Next
            </Button>
        </Flex>
    );
};

export default Pagination;
