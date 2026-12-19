
#include <iostream>
#include "recos_system.h"

int main()
{
    std::cout << "\n";
    std::cout << "================================\n";
    std::cout << "       WELCOME TO RecOS\n";
    std::cout << "================================\n";

    std::cout << "Operating System: "
              << recos_get_name() << "\n";

    std::cout << "Version: "
              << recos_get_version() << "\n";

    if (recos_core_initialize() == 0)
    {
        std::cout << "Native Core: ONLINE\n";
    }
    else
    {
        std::cout << "Native Core: FAILED\n";
        return 1;
    }

    std::cout << "Language Integration: C + C++\n";
    std::cout << "Status: SUCCESS\n";

    std::cout << "================================\n";

    return 0;
}
