/*
 * RecOS Kernel
 * Architecture: x86_64
 * Version: 0.3.0
 */

void kernel_main(void)
{
    for (;;)
    {
        __asm__ volatile ("hlt");
    }
}