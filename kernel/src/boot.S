
.section .text
.global _start
.extern kernel_main

_start:
    cli

    andq $-16, %rsp

    call kernel_main

halt:
    hlt
    jmp halt
