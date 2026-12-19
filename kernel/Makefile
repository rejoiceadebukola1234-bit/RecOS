
CC = x86_64-elf-gcc
AS = nasm
LD = x86_64-elf-ld

CFLAGS = -ffreestanding -O2 -Wall -Wextra -mno-red-zone -mcmodel=kernel
LDFLAGS = -T linker.ld -nostdlib

C_SOURCES = src/kernel.c src/limine_requests.c
ASM_SOURCES = src/boot.S

OBJ = $(C_SOURCES:.c=.o) $(ASM_SOURCES:.S=.o)

all: kernel.elf

kernel.elf: $(OBJ)
	$(LD) $(LDFLAGS) -o $@ $(OBJ)

%.o: %.c
	$(CC) $(CFLAGS) -c $< -o $@

%.o: %.S
	$(CC) $(CFLAGS) -c $< -o $@

clean:
	rm -f $(OBJ) kernel.elf
