# 3D Model Inspect: `/assets/models/oil-well-opt.glb` (2.53 MB)

OVERVIEW
 ────────────────────────────────────────────
| key                | value                            |
| ---                | ---                              |
| version            | 2.0                              |
| generator          | Khronos glTF Blender I/O v5.2.41 |
| extensionsUsed     | none                             |
| extensionsRequired | none                             |



 SCENES
 ────────────────────────────────────────────
| #   | name  | rootName | bboxMin              | bboxMax              | renderVertexCount¹ | uploadVertexCount | uploadNaiveVertexCount |
| --- | ---   | ---      | ---                  | ---                  | ---                | ---               | ---                    |
| 0   | Scene | Base     | -0.869, -0.47, -0.22 | 0.75, 0.69328, 0.305 | 115,836            | 51,158            | 51,158                 |

¹ Expected number of vertices processed by the vertex shader for one render
  pass, without considering the vertex cache.

² Expected number of vertices uploaded to GPU, assuming each Accessor
  is uploaded only once. Actual number uploaded may be higher, 
  dependent on the implementation and vertex buffer layout.

³ Expected number of vertices uploaded to GPU, assuming each Primitive
  is uploaded once, duplicating vertex attributes shared among Primitives.



 MESHES
 ────────────────────────────────────────────
| #   | name             | mode      | meshPrimitives | glPrimitives | vertices | indices | attributes                               | instances | size¹     |
| --- | ---              | ---       | ---            | ---          | ---      | ---     | ---                                      | ---       | ---       |
| 0   | Cube.067         | TRIANGLES | 6              | 19,668       | 23,044   | u16     | NORMAL:f32, POSITION:f32, TEXCOORD_0:f32 | 1         | 855.42 KB |
| 1   | HH_InnerWeb_Mesh | TRIANGLES | 5              | 12,744       | 20,666   | u16     | NORMAL:f32, POSITION:f32, TEXCOORD_0:f32 | 1         | 737.78 KB |
| 2   | CrankArm_L_Mesh  | TRIANGLES | 5              | 3,104        | 5,048    | u16     | NORMAL:f32, POSITION:f32, TEXCOORD_0:f32 | 1         | 180.16 KB |
| 3   | Cylinder.100     | TRIANGLES | 2              | 1,992        | 1,464    | u16     | NORMAL:f32, POSITION:f32, TEXCOORD_0:f32 | 1         | 58.8 KB   |
| 4   | Cylinder.106     | TRIANGLES | 3              | 1,104        | 936      | u16     | NORMAL:f32, POSITION:f32, TEXCOORD_0:f32 | 1         | 36.58 KB  |

⁴ size estimates GPU memory required by a mesh, in isolation. If accessors are
  shared by other mesh primitives, but the meshes themselves are not reused, then
  the sum of all mesh sizes will overestimate the asset's total size. See "dedup".



 MATERIALS
 ────────────────────────────────────────────
| #   | name        | instances | textures                                                  | alphaMode | doubleSided |
| --- | ---         | ---       | ---                                                       | ---       | ---         |
| 0   | RigConcrete | 1         | baseColorTexture, normalTexture, metallicRoughnessTexture | OPAQUE    | ✓           |
| 1   | RigDarkIron | 4         | baseColorTexture, normalTexture, metallicRoughnessTexture | OPAQUE    | ✓           |
| 2   | RigTitanium | 5         | baseColorTexture, normalTexture, metallicRoughnessTexture | OPAQUE    | ✓           |
| 3   | RigGunmetal | 4         | baseColorTexture, normalTexture, metallicRoughnessTexture | OPAQUE    | ✓           |
| 4   | RigChrome   | 4         | baseColorTexture, normalTexture, metallicRoughnessTexture | OPAQUE    | ✓           |
| 5   | RigOrange   | 3         | baseColorTexture, normalTexture, metallicRoughnessTexture | OPAQUE    | ✓           |



 TEXTURES
 ────────────────────────────────────────────
| #   | name            | uri | slots                    | instances | mimeType   | compression | resolution | size      | gpuSize⁵ |
| --- | ---             | --- | ---                      | ---       | ---        | ---         | ---        | ---       | ---      |
| 0   | concrete_nor    |     | normalTexture            | 1         | image/jpeg |             | 512x512    | 48.87 KB  | 1.4 MB   |
| 1   | concrete_albedo |     | baseColorTexture         | 1         | image/jpeg |             | 512x512    | 64.13 KB  | 1.4 MB   |
| 2   | concrete_arm    |     | metallicRoughnessTexture | 1         | image/jpeg |             | 512x512    | 26.81 KB  | 1.4 MB   |
| 3   | darkiron_nor    |     | normalTexture            | 1         | image/jpeg |             | 512x512    | 15.43 KB  | 1.4 MB   |
| 4   | darkiron_albedo |     | baseColorTexture         | 1         | image/jpeg |             | 512x512    | 51.88 KB  | 1.4 MB   |
| 5   | darkiron_arm    |     | metallicRoughnessTexture | 1         | image/jpeg |             | 512x512    | 40.34 KB  | 1.4 MB   |
| 6   | gunmetal_nor    |     | normalTexture            | 3         | image/jpeg |             | 512x512    | 65.58 KB  | 1.4 MB   |
| 7   | titanium_albedo |     | baseColorTexture         | 1         | image/jpeg |             | 512x512    | 102.92 KB | 1.4 MB   |
| 8   | titanium_arm    |     | metallicRoughnessTexture | 1         | image/jpeg |             | 512x512    | 41.95 KB  | 1.4 MB   |
| 9   | gunmetal_albedo |     | baseColorTexture         | 1         | image/jpeg |             | 512x512    | 86.99 KB  | 1.4 MB   |
| 10  | gunmetal_arm    |     | metallicRoughnessTexture | 1         | image/jpeg |             | 512x512    | 45.82 KB  | 1.4 MB   |
| 11  | chrome_albedo   |     | baseColorTexture         | 1         | image/jpeg |             | 512x512    | 81.93 KB  | 1.4 MB   |
| 12  | chrome_arm      |     | metallicRoughnessTexture | 1         | image/jpeg |             | 512x512    | 34.43 KB  | 1.4 MB   |
| 13  | orange_nor      |     | normalTexture            | 1         | image/jpeg |             | 512x512    | 11.21 KB  | 1.4 MB   |
| 14  | orange_albedo   |     | baseColorTexture         | 1         | image/jpeg |             | 512x512    | 40.89 KB  | 1.4 MB   |
| 15  | orange_arm      |     | metallicRoughnessTexture | 1         | image/jpeg |             | 512x512    | 9.82 KB   | 1.4 MB   |

⁵ gpuSize estimates minimum VRAM memory allocation. Older devices may require
  additional memory for GPU compression formats.



 ANIMATIONS
 ────────────────────────────────────────────
No animations found.
