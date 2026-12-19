
#ifndef RECOS_SYSTEM_H
#define RECOS_SYSTEM_H

#ifdef __cplusplus
extern "C" {
#endif

const char* recos_get_name(void);

const char* recos_get_version(void);

int recos_core_initialize(void);

#ifdef __cplusplus
}
#endif

#endif
