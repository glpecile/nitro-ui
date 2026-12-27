# `scripts/prebuildAndroidLibraries.ts` archives the framework's static libraries of an ABI and build type.
# `nitro-ui prepare` sets NITRO_UI_PREBUILT_LIBRARIES to their directory. A library that has an archive there compiles
# one empty source in place of its own and hands the archive to whatever links it, so its include directories and
# definitions stay as declared. App modules and the runtime's own sources still compile.
if(NOT NITRO_UI_PREBUILT_LIBRARIES)
  return()
endif()
get_target_property(NITRO_UI_LAYOUT_PROVIDER_LIBRARY NitroLayoutProvider ALIASED_TARGET)
file(GLOB NITRO_UI_PREBUILT_ARCHIVES "${NITRO_UI_PREBUILT_LIBRARIES}/${ANDROID_ABI}/${CMAKE_BUILD_TYPE}/lib*.a")
foreach(ARCHIVE IN LISTS NITRO_UI_PREBUILT_ARCHIVES)
  get_filename_component(LIBRARY "${ARCHIVE}" NAME_WE)
  string(REGEX REPLACE "^lib" "" LIBRARY "${LIBRARY}")
  if(NOT TARGET ${LIBRARY})
    continue()
  endif()
  # The archive of the layout provider is the SDK's default one.
  if(LIBRARY STREQUAL NITRO_UI_LAYOUT_PROVIDER_LIBRARY AND NOT NITRO_UI_PREBUILT_LAYOUT_PROVIDER)
    continue()
  endif()
  set_property(TARGET ${LIBRARY} PROPERTY SOURCES "${CMAKE_CURRENT_LIST_DIR}/PrebuiltLibrary.c")
  # The archive goes first, so the libraries it needs still follow it on the link line.
  get_target_property(LINKED ${LIBRARY} INTERFACE_LINK_LIBRARIES)
  if(LINKED)
    set_property(TARGET ${LIBRARY} PROPERTY INTERFACE_LINK_LIBRARIES "${ARCHIVE};${LINKED}")
  else()
    set_property(TARGET ${LIBRARY} PROPERTY INTERFACE_LINK_LIBRARIES "${ARCHIVE}")
  endif()
endforeach()
