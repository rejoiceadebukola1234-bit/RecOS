
#include <iostream>
#include "recos_system.h"

int main()
{
    std::cout << "============================\n";
    std::cout << "       Welcome to RecOS\n";
    std::cout << "============================\n";

    std::cout << "System: "
              << recos_get_name() << '\n';

    std::cout << "Version: "
              << recos_get_version() << '\n';

    if (recos_core_initialize() == 0)
    {
        std::cout << "Native Core: Initialized\n";
    }
    else
    {
        std::cout << "Native Core: Initialization failed\n";
        return 1;
    }

    std::cout << "RecOS native program completed.\n";

    return 0;
}
