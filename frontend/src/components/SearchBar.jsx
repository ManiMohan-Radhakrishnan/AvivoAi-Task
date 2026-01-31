import React from 'react';
import { Box, Input } from '@chakra-ui/react';

const SearchBar = ({ searchTerm, setSearchTerm }) => {
    return (
        <Box mb={10} maxW="2xl" mx="auto">
            <Input
                placeholder="Search by name, company, role or country..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                size="lg"
            />
        </Box>
    );
};

export default SearchBar;
