---
title: "为什么这个实体没有唯一 ID？"
description: "唯一 ID 是一种永久标识符（例如序列号），有些实体没有唯一 ID。没有唯一 ID，你就无法在用户界面中重命名该实体。"
ha_category: Configuration
---

当你打开某个{% term entity %}的设置时，可能会看到这条消息：**该实体（'climate.bath'）没有唯一 ID，因此无法在用户界面中管理其设置。**

在以下地方你也可能看到类似的消息：

- 为 Assist 添加别名时：**不支持为没有唯一 ID 的实体添加别名。**
- 为自动化、脚本、场景或辅助元素（helper）分配类别时，例如：**要为自动化分配类别，它必须具有唯一 ID。**
- 在自动化列表中，对于没有唯一 ID 的自动化：**只有分配了唯一 ID 的自动化才可以调试。**

唯一 ID 是一种永久标识符（例如序列号），保证永远不会改变。如果没有唯一 ID，Home Assistant 就无法安全地允许你在用户界面中重命名实体或更改其设置，因为将没有可靠的方法来跟踪你所指的是哪个实体。

你通常会在以下实体上看到这种情况：你在 YAML 中手动创建的实体，或者来自无法确定底层设备唯一 ID 的{% term integration %}的实体。这不是错误，而是集成的限制。要了解你是否可以自己添加唯一 ID，请参阅[我可以自己添加唯一 ID 吗？](#can-i-add-a-unique-id-myself)。

### 每个 ID 的用途

**唯一 ID：**

- 仅在 Home Assistant 内部使用。

**实体 ID：**

- 具有唯一 ID 的实体：实体 ID 仅用作引用，例如在自动化或仪表盘中。
- 没有唯一 ID 的实体：实体 ID 既充当缺失的唯一 ID 的替代品，_又_用作自动化或仪表盘中的引用。

### 这些 ID 可以更改吗？

**唯一 ID：**

- 不可以。它是一个静态标识符。

**实体 ID：**

- 具有唯一 ID 的实体：实体 ID 可以自由更改，只要它遵循 `<domain>.<id>` 格式且不与其他实体冲突即可。如果你更改了实体 ID，请记得更新自动化和仪表盘中的引用。
- 没有唯一 ID 的实体：实体 ID 被视为固定标识符，无法更改。

如果你的实体没有唯一 ID，你仍然可以通过 YAML 中的[手动自定义选项](/home-assistant/docs/configuration/customizing-entities/)调整某些属性。

### 如何删除没有唯一 ID 的实体？

没有唯一 ID 的实体不会存储在实体注册表中，因此你无法从用户界面中删除它们。要删除此类实体，需要删除或更改创建该实体的配置。

- 如果你在 YAML 中手动创建了该实体，请删除其配置。然后前往 {% my tools_yaml title="**Settings** > **Tools** > **YAML**" %}，如果列出了受影响的配置，则重新加载它。否则，重启 Home Assistant。
- 如果该实体由某个集成创建，请前往 {% my integrations title="**Settings** > **Devices & services**" %}，选择该集成，然后重新配置或删除提供该实体的来源。可用选项取决于具体的集成，详情请查看其文档。

### 我可以自己添加唯一 ID 吗？

这取决于集成。

- 如果你在 YAML 中创建了该实体，请查看其集成的文档中是否有 `unique_id` 选项。一些集成（例如 [Template](/home-assistant/integrations/template/) 和 [MQTT](/home-assistant/integrations/mqtt/)）允许你自己设置唯一 ID。一旦实体具有了唯一 ID，你就可以在用户界面中重命名它并更改其设置。
- 如果集成不提供该选项，你就无法自己添加唯一 ID。它必须来自集成，因为每次 Home Assistant 启动时，它都需要识别相同的设备或服务。

如果某个集成不提供唯一 ID，可以对其进行改进以支持此功能。欢迎贡献。请参阅[开发者文档](https://contributors.home-assistant.io/core/)开始上手，并参阅[实体注册表文档](https://contributors.home-assistant.io/core/entities/registry/)了解更多关于唯一 ID 的信息。
