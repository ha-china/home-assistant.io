---
title: "向语音助手公开实体"
description: 关于向 Assist、Alexa 和 Google Home 公切实体的分步说明。
related:
  - docs: /voice_control/voice_remote_cloud_assistant/
    title: 使用 Home Assistant Link 创建助手
  - docs: /voice_control/voice_remote_local_assistant/
    title: 创建本地助手
  - docs: /voice_control/best_practices/
    title: Assist 的最佳实践
---

Assist 只能看到并控制你向它公开的{% term entities %}。这样，你可以决定哪些设备可以通过语音控制。有一个例外：选择了 **Home Assistant** {% term "AI tools" %}（AI 工具）集合的{% term "conversation agent" %}（对话代理）可以访问所有实体，包括你从未公开过或已停止公开的实体。详情请参阅 [AI 工具集合](/home-assistant/integrations/llm/#sets-of-ai-tools)。

## 自动公开的实体

在你添加常见{% term devices %}时，Home Assistant 会自动将它们公开给{% term Assist %}。这是 **Assist** 卡片上的 **公开新实体** 设置，位于{% my voice_assistants title="**Settings** > **Voice assistants**" %}下。该设置默认开启。

当 **公开新实体** 开启时，Home Assistant 会将以下类型的新{% term entity %}自动公开给 Assist：

- 灯、开关、风扇、卷帘、气候设备、加湿器、热水器、吸尘器、媒体播放器、场景和待办事项列表。
- 用于门、车库门、窗、锁及其他开口的二进制传感器，以及检测运动或存在的二进制传感器。这些传感器只报告状态。Assist 可以告诉你门是否开着，但无法通过它们打开或解锁任何东西。
- 测量温度、湿度、一氧化碳、二氧化碳、PM2.5、PM10、挥发性有机化合物或空气质量指数的传感器。

{% term Covers %}（卷帘）包括车库门和大门，因此 Home Assistant 也会自动公开它们。如果你不想通过语音打开它们，请停止公开。步骤请参阅[取消公开实体](#unexposing-entities)。

Home Assistant 从不自动公开其他实体。例如，锁、警报控制面板和{% term scripts %}会保持未公开状态，直到你自己公开它们。配置实体、诊断实体和隐藏实体也永远不会被自动公开。

实体添加后会保持其设置，直到你更改它。你可以随时公开或停止公开任何实体。

**Alexa** 和 **Google Home** 卡片有各自的 **公开新实体** 设置，默认关闭。

## Alexa 和 Google Home

通过 [Home Assistant Link](/home-assistant/integrations/cloud/)，你还可以使用 Alexa 或 Google Home 控制你的{% term entities %}。它们各自在 **语音助手** 页面上有自己的卡片，以及各自的公开设置。你向它们公开实体的方式与向{% term Assist %}公开相同。

要以这种方式使用 Alexa 或 Google Home，你需要满足以下条件：

- 你已登录 Home Assistant Link。
- Alexa 或 Google Home 已连接到 Home Assistant Link：
  - 对于 Alexa，需在 Alexa 应用中启用 Home Assistant 技能。步骤请参阅 Home Assistant Link 文档中的 [Alexa](https://support.nabucasa.com/hc/articles/25619363899677)。
  - 对于 Google Home，需在 Google Home 应用中添加 **Home Assistant Link by Nabu Casa** 服务。步骤请参阅 Home Assistant Link 文档中的 [Google Home](https://support.nabucasa.com/hc/articles/25619376817053)。
- 在{% my voice_assistants title="**Settings** > **Voice assistants**" %}下的卡片中，Alexa 或 Google Home 已开启。

如果你在没有 Home Assistant Link 的情况下设置 Alexa 或 Google Home，则改为在{% term YAML %}中选择实体。详情请参阅 Alexa 的 [Configure filter](/home-assistant/integrations/alexa.smart_home/#configure-filter) 以及 [Google Home](/home-assistant/integrations/google_assistant/){% term integration %}（集成）。

## 向语音助手公开实体

你可以在 **公开** 选项卡中一次公开多个{% term entities %}，或在单个实体的设置中公开单个实体。这两种方式都适用于{% term Assist %}、Alexa 和 Google Home。

### 从公开选项卡公开实体

使用 **公开** 选项卡一次公开多个{% term entities %}，或公开 Home Assistant 不会自动公开的实体。例如，你添加了一把智能锁，想用{% term Assist %}锁上前门。或者你刚连接了 Alexa，想让它打开客厅的灯。该选项卡还会显示语音助手可以使用哪些实体。

前提条件：

- 一个管理员账户。
- 对于 Alexa 或 Google Home：[Alexa 和 Google Home](#alexa-and-google-home) 中的要求。

从公开选项卡公开实体：

1. 前往{% my voice_assistants title="**Settings** > **Voice assistants**" %}。
2. 在语音助手卡片底部，选择显示已公开实体数量的文本。
   - 结果：**公开** 选项卡打开。它只列出公开给该语音助手的实体。
   - 例如，在 **Assist** 卡片底部，文本显示 **12 entities exposed**。
   - 如果 **Alexa** 或 **Google Home** 卡片显示的是 **Show entities**，则说明你在{% term "`configuration.yaml`" %}文件中配置了实体过滤器。在这种情况下，你无法在 UI 中更改公开的实体。
3. 在右下角，选择 **公开实体** {% icon "mdi:plus" %}。
4. 选择要公开的实体。
   - 要查找实体，请使用搜索框。
5. 选择 **公开**，然后选择实体数量。
   - 结果：语音助手可以使用这些实体。
   - 例如，按钮显示 **Expose 3 entities**。

### 从实体设置中公开单个实体

当你已经在处理某个{% term entity %}时，可以使用该实体的设置。例如，你刚安装了一盏新的吸顶灯，并从其{% term device %}页面打开了它。你可以直接在那里公开它，而无需前往 **公开** 选项卡。在同一个对话框中，你还可以添加[别名](/home-assistant/voice_control/aliases/)，即语音助手能识别的该实体的其他名称。

前提条件：

- 一个管理员账户。
- 该实体具有[唯一 ID](/home-assistant/faq/unique_id/)。没有唯一 ID 的实体没有语音助手设置。要公开它们，请使用[公开选项卡](#exposing-entities-from-the-expose-tab)。
- 对于 Alexa 或 Google Home：[Alexa 和 Google Home](#alexa-and-google-home) 中的要求。

从实体设置中公开单个实体：

1. 打开该实体。
   - 例如，在{% my entities title="**Settings** > **Devices & services** > **Entities**" %}下选择它。
   - 如果该实体已列在 **公开** 选项卡上，你也可以在那里选择它，然后继续执行步骤 4。
2. 选择 **设置** {% icon "mdi:cog-outline" %}。
3. 选择 **语音助手**。
4. 在 **公开** 下，打开你想使用的语音助手。如果你只看到主 **公开** 开关，请使用[公开选项卡](#exposing-entities-from-the-expose-tab)来选择单个助手。主开关会将实体公开给 UI 中管理的所有受支持的助手。
   - 结果：更改立即生效。
   - 例如，打开 **Assist**。
   - 如果某个语音助手显示 **Unsupported**，则它无法控制这种类型的实体。
   - 对于门、车库门和锁，Google Home 还会显示 **Ask for PIN**。如果你打开它，Google Home 会要求输入你在 **Google Home** 卡片上 **安防设备** 下设置的 PIN 码。

## 取消公开实体

当你不再想通过语音控制某个{% term entity %}时，可以取消公开它。例如，Home Assistant 自动向{% term Assist %}公开了一个新车库门，而你不想通过语音打开它。只有你选择的语音助手会停止使用该实体。取消公开不会从 Home Assistant 中移除该实体。

前提条件：

- 一个管理员账户。
- 对于 Alexa 或 Google Home：[Alexa 和 Google Home](#alexa-and-google-home) 中的要求。

取消公开实体：

1. 前往{% my voice_assistants title="**Settings** > **Voice assistants**" %}。
2. 在语音助手卡片底部，选择显示已公开实体数量的文本。
   - 结果：**公开** 选项卡打开。它只列出公开给该语音助手的实体。
3. 选择 **进入选择模式** {% icon "mdi:format-list-checks" %}。
4. 选择实体。
5. 选择 **取消公开**，然后在确认对话框中再次选择 **取消公开**。
   - 结果：语音助手不再能使用这些实体。
   - 选择了 **Home Assistant** {% term "AI tools" %}集合的{% term "conversation agent" %}仍然可以访问它们。详情请参阅 [AI 工具集合](/home-assistant/integrations/llm/#sets-of-ai-tools)。
   - 要取消公开单个实体，你也可以在该实体的设置中关闭该语音助手，如[从实体设置中公开单个实体](#exposing-a-single-entity-from-its-settings)所述。

## 更改公开新实体设置

**公开新实体** 决定 Home Assistant 是否在你添加新{% term entities %}时自动将它们公开给语音助手。每个语音助手都有自己的设置：

- 对于{% term Assist %}，默认开启。如果你想自己决定每个实体，可以将其关闭。例如，你不想在做出决定之前就公开一个新车库门。关于它公开的实体类型，请参阅[自动公开的实体](#entities-that-are-exposed-automatically)。
- 对于 Alexa 和 Google Home，默认关闭。如果你想用它们控制每个新实体，可以将其开启。例如，你经常添加新的灯和开关，并希望用 Alexa 控制每一个，而无需自己手动公开。Home Assistant 使用与 Assist 相同的[自动公开规则](#entities-that-are-exposed-automatically)。

前提条件：

- 一个管理员账户。
- 对于 Alexa 或 Google Home：[Alexa 和 Google Home](#alexa-and-google-home) 中的要求。

更改公开新实体设置：

1. 前往{% my voice_assistants title="**Settings** > **Voice assistants**" %}。
2. 在语音助手卡片上，打开或关闭 **公开新实体**。
   - 结果：该设置适用于你从现在开始添加的实体。之前添加的实体保持原样。
   - 要停止公开已公开的实体，请参阅[取消公开实体](#unexposing-entities)。
