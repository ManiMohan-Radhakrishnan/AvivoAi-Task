import { extendTheme } from '@chakra-ui/react';

const theme = extendTheme({
    config: {
        initialColorMode: 'light',
        useSystemColorMode: false,
    },
    fonts: {
        heading: `'Outfit', sans-serif`,
        body: `'Outfit', sans-serif`,
    },
    colors: {
        brand: {
            50: '#e0fbfc',
            100: '#beeeff',
            200: '#8ae0ff',
            300: '#53d0ff',
            400: '#23c1ff',
            500: '#00a3e0',
            600: '#007eae',
            700: '#005a7d',
            800: '#00374e',
            900: '#001620',
            neon: '#005a7d', // Darker blue for light mode contrast
            pink: '#d500bf',
        },
        bg: {
            light: '#f7fafc',
            paper: '#ffffff',
        }
    },
    styles: {
        global: (props) => ({
            body: {
                bg: 'gray.50',
                color: 'gray.800',
            },
            '::selection': {
                bg: 'brand.200',
                color: 'black',
            }
        }),
    },
    components: {
        Button: {
            baseStyle: {
                fontWeight: '600',
                borderRadius: 'full',
            },
            variants: {
                solid: (props) => ({
                    bg: props.colorScheme === 'brand' ? 'brand.500' : `${props.colorScheme}.500`,
                    color: 'white',
                    _hover: {
                        bg: props.colorScheme === 'brand' ? 'brand.600' : `${props.colorScheme}.600`,
                        transform: 'translateY(-1px)',
                        boxShadow: 'md',
                    },
                    transition: 'all 0.2s ease',
                }),
                outline: {
                    border: '1px solid',
                    borderColor: 'gray.200',
                    _hover: {
                        bg: 'gray.50',
                        borderColor: 'brand.500',
                    }
                },
                ghost: {
                    _hover: {
                        bg: 'blackAlpha.50',
                        color: 'brand.600',
                    }
                }
            },
            defaultProps: {
                colorScheme: 'brand',
            }
        },
        Input: {
            variants: {
                filled: {
                    field: {
                        bg: 'white',
                        border: '1px solid',
                        borderColor: 'gray.200',
                        borderRadius: 'xl',
                        _hover: {
                            bg: 'gray.50',
                            borderColor: 'gray.300',
                        },
                        _focus: {
                            bg: 'white',
                            borderColor: 'brand.500',
                            boxShadow: '0 0 0 1px var(--chakra-colors-brand-500)',
                        },
                        _placeholder: {
                            color: 'gray.400'
                        }
                    },
                },
            },
            defaultProps: {
                variant: 'filled',
            },
        },
        Badge: {
            baseStyle: {
                borderRadius: 'md',
                textTransform: 'uppercase',
                fontWeight: 'bold',
                px: 2,
                py: 0.5,
            },
            variants: {
                subtle: (props) => ({
                    bg: `${props.colorScheme}.50`,
                    color: `${props.colorScheme}.700`,
                    border: '1px solid',
                    borderColor: `${props.colorScheme}.100`,
                })
            }
        }
    },
});

export default theme;
