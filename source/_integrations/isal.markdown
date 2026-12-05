---
description: 智能存储加速
ha_release: 2024.6
ha_domain: isal
---

[`zlib`](https://github.com/madler/zlib) 是 [`aiohttp`](https://github.com/aio-libs/aiohttp) 的一个瓶颈，尤其是对于 WebSocket 连接。[智能存储加速（Intelligent Storage Acceleration）](https://github.com/intel/isa-l)用于加速 [`aiohttp`](https://github.com/aio-libs/aiohttp)，因为它可以将压缩[速度提升](https://github.com/pycompression/python-isal/tree/develop/benchmark_scripts)多达 5 倍。

## 配置

{% term "Home Assistant Operating System" %} 和 {% term "Home Assistant Container" %} 安装方式已经预装了 `isal`，无需任何操作。

如果由于某种原因您已将其移除，并且您的系统支持 [`isal`](https://github.com/pycompression/python-isal)，则可以通过以下配置启用它：

```yaml
# Example configuration.yaml entry
isal:
```
