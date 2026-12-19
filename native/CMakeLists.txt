
cmake_minimum_required(VERSION 3.16)

project(RecOSNativeCore
    VERSION 0.2.0
    LANGUAGES C CXX
)

set(CMAKE_C_STANDARD 11)
set(CMAKE_C_STANDARD_REQUIRED ON)

set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)

add_executable(recos_native
    src/main.cpp
    src/recos_system.c
)

target_include_directories(recos_native PRIVATE include)
