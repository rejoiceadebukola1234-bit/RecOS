
#include <stdint.h>

/* RecOS Limine request start marker */
__attribute__((used, section(".limine_requests_start"), aligned(8)))
volatile uint64_t limine_requests_start_marker[4] = {
    0xf6b8f4b39de7d1ae,
    0xfab91a6940fcb9cf,
    0x785c6ed015d3e316,
    0x181e920a7852b9d9
};

/* Request Limine base revision 6 */
__attribute__((used, section(".limine_requests"), aligned(8)))
volatile uint64_t limine_base_revision[3] = {
    0xf9562b2d5c95a6c8,
    0x6a7b384944536bdc,
    6
};

/* RecOS Limine request end marker */
__attribute__((used, section(".limine_requests_end"), aligned(8)))
volatile uint64_t limine_requests_end_marker[2] = {
    0xadc0e0531bb10d03,
    0x9572709f31764c62
};
