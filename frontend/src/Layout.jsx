import React from 'react';
import { ChakraProvider, Box, Container } from '@chakra-ui/react';
import theme from './theme';

const Layout = ({ children }) => {
    return (
        <ChakraProvider theme={theme}>
            <Box minH="100vh">
                <Container maxW="100%" px={{ base: 4, md: 8 }} py={8}>
                    {children}
                </Container>
            </Box>
        </ChakraProvider>
    );
};

export default Layout;
