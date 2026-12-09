---
title: "我可以在 Raspberry Pi 4 上从 USB 驱动器运行 Home Assistant 吗？"
description: "可以，但有一些注意事项。推荐的做法是保留 SD 卡，并使用数据磁盘功能将数据转移到 USB 驱动器上。"
ha_category: Home Assistant
---

可以，但有一些注意事项。在 Raspberry Pi 4 上使用 USB 驱动器有两种方式。

### 推荐：USB 上的数据磁盘

{% term "Home Assistant Operating System" %} 提供数据磁盘功能，可以将你的所有数据移动到外接的 USB 驱动器（例如 SSD）上，同时 SD 卡仍保留在原位用于启动操作系统。这样既能获得 SSD 带来的大部分速度和可靠性优势，又无需面对从 USB 启动的复杂性。有关操作说明，请参阅[使用外部数据磁盘](/home-assistant/common-tasks/os/#using-external-data-disk)。

### 完全从 USB 启动

对于_某些_设备来说，完全从 USB 驱动器启动 Home Assistant Operating System（不使用 SD 卡）是可行的，但这一过程比较脆弱。启动过程需要经过固件、U-Boot 和操作系统，每一环节都必须与 USB 设备进行协商，因此在其中任一阶段启动失败的可能性是真实存在的。

已知可与 Raspberry Pi OS 配合使用的 USB 驱动器（参见 Raspberry Pi 论坛）更有可能与 Home Assistant Operating System 兼容。然而，由于 Home Assistant Operating System 的启动链中包含 U-Boot，一些在 Raspberry Pi OS 上运行良好的驱动器在 Home Assistant Operating System 上却_无法_工作。找到合适的硬件组合可能需要一些反复试验。

如果你只是想要比 SD 卡更可靠的存储方案，上述数据磁盘选项是更稳妥的选择。
