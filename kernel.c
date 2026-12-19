
/*
 * RecOS Kernel
 * Architecture: x86_64
 * Version: 0.3.0
 */

typedef unsigned long long uint64_t;

void kernel_main(void)
{
    /*
     * RecOS kernel initialization
     */

    for (;;)
    {
        __asm__ volatile ("hlt");
    }
}
