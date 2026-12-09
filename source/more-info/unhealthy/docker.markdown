---
title: "Docker 环境无法正常工作"
description: "有关 Docker 环境配置错误导致系统被标记为不健康的更多信息。"
---

Docker 是 Supervisor 大部分操作的核心，因此正确配置 Docker 并使其按 Supervisor 预期的方式运行非常重要。

如果未满足以下任何要求，Supervisor 将被标记为不健康：

- [运行不受支持的软件](/home-assistant/more-info/unsupported/software)
- [运行不受支持的 Docker 版本](/home-assistant/more-info/unsupported/docker_version)
- [在 LXC 下运行 Supervisor](/home-assistant/more-info/unsupported/lxc)
- [未以特权模式运行 Supervisor](/home-assistant/more-info/unsupported/privileged)
