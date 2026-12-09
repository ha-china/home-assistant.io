---
title: "排查配置问题"
description: "Home Assistant 配置中的常见问题及其解决方法，包括如何阅读日志以及在重启前检查 YAML。"
related:
  - docs: /docs/configuration/
  - docs: /docs/configuration/customizing-entities/
    title: 更改实体名称和 ID
---

在配置 Home Assistant 时，你可能会遇到问题。例如，某个集成没有显示出来，或者行为异常。本页将讨论一些最常见的问题。

在我们深入常见问题之前，请确保你知道自己的配置目录在哪里。Home Assistant 启动时会打印出它正在使用的配置目录。

每当集成或配置选项产生警告时，该警告都会存储在[日志](/home-assistant/integrations/logger/#viewing-logs)中。

## 我的集成没有显示出来

当某个集成没有显示出来时，可能有多种不同情况。在尝试以下任何步骤之前，请务必查看[日志](/home-assistant/integrations/logger/#viewing-logs)，看看是否有与你正在尝试设置的集成相关的错误。

如果你的配置文件中存在错误条目，可以使用下面的配置检查命令来帮助找出它们。

### 配置问题

Home Assistant 最常见的问题之一，是 {% term "`configuration.yaml`" %} 或其他配置文件无效。要找出问题，请在 {% my tools_yaml title="**Settings** > **Tools** > **YAML**" %} > **检查配置** 下检查你的配置。你也可以从命令行运行配置检查：

- [Home Assistant Operating System](/home-assistant/common-tasks/os/#running-a-configuration-check-from-the-cli)
- [Home Assistant Container](/home-assistant/common-tasks/container/#configuration-check)

{% details "Home Assistant reports an invalid configuration" %}

#### 症状：出现“Invalid config for”错误

配置检查或日志会显示以 `Invalid config for` 开头的错误，后面跟着集成名称。例如：`Invalid config for 'example' at configuration.yaml, line 12: required key 'host' not provided`。

##### 描述

该集成的配置与集成所期望的不匹配。例如，缺少必需设置、选项拼写错误，或值的类型错误。错误通常会显示问题所在的文件和行号。

##### 解决方法

1. 打开错误中提到的文件，并转到它提到的行。
2. 将配置与该集成的文档进行比较。你可以在[集成页面](/home-assistant/integrations/)上找到该文档。
   - 如果缺少必需设置，请添加它。
   - 如果某个选项无效，请检查其拼写。错误通常会提示你原本想用的选项。
3. 如果你不确定 {% term YAML %} 结构是否正确，请使用在线工具检查，例如 [YAML 在线解析器](https://yaml-online-parser.appspot.com/) 或 [YAML 验证器](https://codebeautify.org/yaml-validator/)。要了解常见的 YAML 错误，请阅读 SaltStack 编写的 [YAML IDIOSYNCRASIES](https://docs.saltproject.io/en/latest/topics/troubleshooting/yaml_idiosyncrasies.html)。其中的示例专门针对 SaltStack，但它们很好地解释了 YAML 问题。
4. 再次检查你的配置。

{% enddetails %}

{% details "Only one of several sections with the same name works" %}

#### 症状：“contains duplicate key”

你多次添加了同一个顶层配置段，例如两次添加 `sensor:`，而其中只有一个生效。日志会显示类似 `YAML file configuration.yaml contains duplicate key "sensor". Check lines 10 and 20` 的警告。

##### 描述

一个 {% term YAML %} 文件中每个顶层配置段只能出现一次。如果某个配置段出现两次，Home Assistant 只会使用最后一个。

##### 解决方法

将这些配置段合并为一个，并在其下列出每个平台：

```yaml
sensor:
  - platform: forecast
    ...
  - platform: bitcoin
    ...
```

{% enddetails %}

{% details "Home Assistant can't read a configuration file" %}

#### 症状：“'utf-8' codec can't decode byte”

日志会显示类似 `Unable to read file configuration.yaml: 'utf-8' codec can't decode byte` 的错误。

##### 描述

所有配置文件（包括 {% term "`configuration.yaml`" %}）都必须以 UTF-8 编码保存。某些编辑器会以不同的编码保存文件，例如当文件包含特殊字符时。

##### 解决方法

在文本编辑器中打开错误中提到的文件，并再次以 UTF-8 编码保存。

{% enddetails %}

{% details "Unexpected error validating config" %}

#### 症状：“Unexpected error calling config validator”

当你检查配置时，会看到以 `Unexpected error calling config validator:` 开头的错误。随后日志会显示 `Unexpected error validating config`。

##### 描述

检查你的某个集成配置的代码意外停止了，而不是报告哪里出错。这通常是由集成（往往是自定义集成）中的缺陷，或集成不期望的配置造成的。

##### 解决方法

1. 转到 {% my logs title="**Settings** > **System** > **Logs**" %}，并打开 `Unexpected error validating config` 条目。
   - 该条目由 `homeassistant.helpers.check_config` 记录，因此它看起来可能像是 Home Assistant 本身的问题。
   - 要找出导致该错误的集成，请在完整错误中查找类似 `custom_components/<name>/`（用于自定义集成）或 `homeassistant/components/<name>/`（用于内置集成）的路径。
2. 检查该集成的 {% term YAML %} 配置是否有错误，例如值放错位置或值类型错误。将其与该集成的文档进行比较。
3. 如果它是自定义集成，请将其更新到最新版本。如果错误仍然存在，请向该自定义集成的作者报告。
4. 如果它是内置集成，并且你的配置看起来正确，请[报告问题](/home-assistant/help/reporting_issues/)，并附上日志中的错误。

{% enddetails %}

{% details "An integration can't install its dependencies" %}

#### 症状：出现“Requirements for … not found”错误

集成无法启动，日志会显示类似 `Setup failed for 'example': Requirements for example not found` 的错误。

##### 描述

几乎所有集成都会使用额外的软件包来与你的设备和服务通信。Home Assistant 在设置集成时会安装这些软件包。有时它无法安装它们，例如因为没有互联网连接。

##### 解决方法

1. 确保 Home Assistant 已连接到互联网。
2. 重启 Home Assistant，并检查问题是否仍然存在。
3. 如果仍然存在，请查看[日志](/home-assistant/integrations/logger/#viewing-logs)，了解有关该错误的更多详细信息。
4. 如果找不到原因，请[报告问题](/home-assistant/help/reporting_issues/)，并附上日志中的错误。

{% enddetails %}

{% details "An integration stops working" %}

#### 症状：集成无法工作，或在一段时间后停止工作

某个集成在你设置好后立即无法工作，或者在 Home Assistant 运行一段时间后停止工作。

##### 描述

这可能有许多原因，例如设备或服务的问题、网络问题，或集成中的缺陷。

##### 解决方法

1. [检查该集成的健康状况](#checking-the-health-of-an-integration)。
2. 查看[日志](/home-assistant/integrations/logger/#viewing-logs)，了解与该集成相关的错误。
   - 要获取更多详细信息，请为该集成[开启调试日志记录](#enabling-debug-logging)。
3. 查看该集成文档页面上的故障排查部分。
4. 如果找不到原因，请[报告问题](/home-assistant/help/reporting_issues/)，并附上日志。

{% enddetails %}

#### 多个文件

如果你的设置使用多个文件，请确保指针正确，并且文件的格式有效。理解不同类型的 `!include` 以及每个文件的内容应如何组织很重要——有关将配置拆分为多个文件的各种方法的更多信息，请参见[此处](/home-assistant/docs/configuration/splitting_configuration)。

```yaml
light: !include devices/lights.yaml
sensor: !include devices/sensors.yaml
```

`lights.yaml` 的内容（注意其中不包含 `light:`）：

```yaml
- platform: hyperion
  host: 192.168.1.98
  ...
```

`sensors.yaml` 的内容：

```yaml
- platform: mqtt
  name: "Room Humidity"
  state_topic: "room/humidity"
- platform: mqtt
  name: "Door Motion"
  state_topic: "door/motion"
  ...
```

{% note %}
每当你报告问题时，请注意我们是志愿者，无法接触世界上的每一台设备，也没有无限的时间来修复所有问题。
{% endnote %}

### 实体名称

实体名称中唯一有效的字符是：

- 小写字母
- 数字
- 下划线

实体名称不得以下划线开头或结尾。如果你从 UI 使用其他字符创建实体，Home Assistant 会验证名称。如果你直接在 {% term YAML %} 文件中更改名称，那么 Home Assistant 可能不会为该实体生成错误。但是，尝试使用该实体会生成错误（也可能静默失败）。

有关如何更改实体名称的说明，请参阅[自定义实体](/home-assistant/docs/configuration/customizing-entities/)一节。

## 使用 AI 进行故障排查

AI 可以帮助你查明某个 {% term integration %} 为什么无法工作。你可以在 {% term Assist %} 中向 {% term "conversation agent" %} 提问，或向 {% term "AI app" %}（例如 Claude 或 ChatGPT）提问。借助 **Home Assistant** 的 {% term "AI tools" %} 集合，对话代理或 AI 应用可以读取你的日志、集成状态以及有关你系统的信息。你可以按照[调试日志和诊断](#debug-logs-and-diagnostics)中的步骤检查答案。AI 还可以帮助你配置 Home Assistant。有关详细信息，请参阅[使用 AI 配置 Home Assistant](/home-assistant/common-tasks/general/configuring-with-ai/)。

{% important %}
**共享敏感信息的风险**

对话代理或 AI 应用会将其读取的内容发送给其 AI 提供商。这包括你的日志。**获取日志** AI 工具会屏蔽看起来像凭据的值，但它无法识别所有机密。日志还可能包含其他敏感信息。例如，日志可能包含 IP 地址、用户名或你的位置。

为避免这种情况：

- 提问前，请检查日志中包含什么。有关详细信息，请参阅[日志中的敏感信息](/home-assistant/common-tasks/general/logs/#sensitive-information-in-logs)。
- 在不需要调试日志记录时将其关闭。调试日志通常包含更多敏感信息。
- 使用本地 AI 模型。这样你的日志就不会离开你的网络。例如，使用来自 [Ollama](/home-assistant/integrations/ollama/) 的对话代理，它在你家中的计算机上运行 AI 模型。对于 AI 应用，请参阅[向 AI 应用提问](#asking-an-ai-app)。
{% endimportant %}

### 在 Assist 中向对话代理提问

你可以在 Home Assistant 的 Assist 对话框中向对话代理提问。**Home Assistant** AI 工具还可以在不先询问你的情况下更改内容。例如，它们可以重新加载集成或执行动作。有关详细信息，请参阅 [AI 工具集](/home-assistant/integrations/llm/#sets-of-ai-tools)。

先决条件：

- Home Assistant 中的管理员账户。
- 一个其对话代理使用 **Home Assistant** AI 工具集的助手。有关步骤，请参阅[为 Home Assistant AI 工具设置单独的助手](/home-assistant/integrations/llm/#setting-up-a-separate-assistant-for-the-home-assistant-ai-tools)。

要在 Assist 中向对话代理提问：

1. 在仪表盘右上角，选择 **Assist** {% icon "mdi:comment-processing-outline" %}。
   - 在窄屏幕上，它位于 **菜单** {% icon "mdi:dots-vertical" %} 下。在计算机上，你也可以按 <kbd>A</kbd>。
2. 在对话框顶部，选择助手的名称，并选择使用 Home Assistant AI 工具的助手。
3. 描述问题，并询问其原因。
   - 例如，询问“为什么我的集成不工作？”或“日志中有哪些错误？”
4. 可选：要查看对话代理查看了什么，请在答案上方选择 **显示详情**。
   - 结果：详情会列出对话代理使用的 AI 工具，以及它得到的结果。
5. 在根据答案采取行动之前，请先检查答案。
   - 对话代理可能会出错。请将其答案与[日志](/home-assistant/common-tasks/general/logs/)进行比较。

### 向 AI 应用提问

你也可以向 {% term "AI app" %} 提问。例如，你可以询问 Claude、ChatGPT、Claude Code、Codex 或 OpenCode。AI 应用通过 [Model Context Protocol](/home-assistant/integrations/mcp_server/) 集成连接到 Home Assistant。然后，它使用与对话代理相同的 AI 工具。

要让日志保留在你的网络中，请使用带有本地 AI 模型的 AI 应用。例如，OpenCode 可以使用你家中计算机上 Ollama 服务器中的模型。有关步骤，请参阅 Ollama 文档中的 [OpenCode](https://docs.ollama.com/integrations/opencode)。

先决条件：

- Home Assistant 中的管理员账户。
- 支持 <abbr title="Model Context Protocol">MCP</abbr> 服务器的 AI 应用。

要向 AI 应用提问：

1. 将你的 AI 应用连接到 Home Assistant，并使用管理员账户登录。
   - 有关步骤，请参阅 Model Context Protocol 文档中的[先决条件](/home-assistant/integrations/mcp_server/#prerequisites)和[客户端配置](/home-assistant/integrations/mcp_server/#client-configuration)。
   - 使用 **主 URL**。各个单独的 URL 会忽略集成的配置选项，包括 **只读**。
   - AI 应用需要 **Home Assistant** AI 工具集。当你启用该集成时，主 URL 会包含它。如果你之前已设置好，请检查 **公开所有 AI 工具** 是否已开启，或 **AI 工具** 下是否已选择 **Home Assistant**。
2. 可选：要阻止 AI 应用更改任何内容，请开启 **只读**。有关详细信息，请参阅[配置选项](/home-assistant/integrations/mcp_server/#configuration-options)。
   - 此选项仅适用于主 URL。各个单独的 URL 会忽略它。
   - 结果：AI 应用仍然可以读取你的日志，但无法更改任何内容。例如，它无法重新加载集成或执行动作。
3. 在 AI 应用中描述问题，并询问其原因。
   - 例如，询问“为什么我的集成不工作？”或“日志中有哪些错误？”
4. 在根据答案采取行动之前，请先检查答案。
   - AI 应用可能会出错。请将其答案与[日志](/home-assistant/common-tasks/general/logs/)进行比较。

## 检查集成的健康状况

当某个集成未按预期工作时，请先检查其健康状况。健康状况检查会集中显示该集成是否已设置、其哪些实体不可用，以及是否存在未解决的修复项或日志中的错误。对于大多数问题，它还会链接到你可以修复问题的页面。

1. 转到 {% my integrations title="**Settings** > **Devices & services**" %}，并选择该集成。
2. 在有问题的条目上，选择 **菜单** {% icon "mdi:dots-vertical" %} > **健康状况** {% icon "mdi:heart-pulse" %}。
   - 如果你多次设置该集成，集成页面会为每个条目列出对应项。
   - 结果：会打开 **……的健康状况** 对话框。顶部会说明一切正常、有些内容需要检查，还是该集成存在问题。
3. 检查此摘要下方的各行：
   - 条目的状态。例如 **已加载** 或 **设置失败，将重试**。如果设置失败，该行还会显示错误。
   - 该条目是否需要重新认证或重新配置。要执行此操作，请选择 **前往集成**。
   - 其有多少实体可用。对话框最多列出 5 个不可用实体。要查看该条目的所有实体，请选择 **查看实体**。
   - 未解决修复项的数量。要查看它们，请选择 **查看修复**。
   - 最近日志中的错误和警告数量。要查看它们，请选择 **查看日志**。日志打开时会带有针对该集成的筛选器。
   - 该集成启动所用时间。
   - 修复项、日志消息和启动时间针对的是整个集成，而不是单个条目。如果你多次设置该集成，它们可能来自另一个条目。
4. 如果健康状况检查没有显示原因，请[开启调试日志记录](#enabling-debug-logging)，或[下载诊断信息](#downloading-diagnostics)。

## 启动期间的问题

{% details "Home Assistant takes a long time to start" %}

### 症状：Home Assistant 启动时间很长

重启后，Home Assistant 会在屏幕底部长时间显示 **Home Assistant 正在启动** 消息。在启动完成之前，某些功能尚不可用。

#### 描述

Home Assistant 会在启动期间设置所有集成。当所有集成都已设置完成或设置失败时，启动才算完成。某个集成如果等待没有响应的设备或服务，可能会使启动耗时更长。

#### 解决方法

这些步骤需要管理员权限。其他用户看不到 **启动详情** 按钮。

1. 在 Home Assistant 启动时，在 **Home Assistant 正在启动** 消息中选择 {% icon "mdi:information-outline" %} **启动详情**。
   - 对话框会显示此刻正在设置哪些集成，以及已用时间。
   - 启动后，它会显示最慢的集成以及设置失败的集成。
   - 有关详细信息，请参阅[跟踪 Home Assistant 的启动过程](/home-assistant/more-info/system-information/#following-the-startup-of-home-assistant)。
2. 如果启动已经完成，请检查[集成启动时间](/home-assistant/more-info/system-information/#viewing-integration-startup-times)。
3. 对于启动缓慢或设置失败的集成，请[检查其健康状况](#checking-the-health-of-an-integration)。
   - 它通常会等待没有响应的设备或服务。请检查该设备是否已开启并连接到你的网络。
4. 如果原因仍不明确，请为该集成[开启调试日志记录](#enabling-debug-logging)，然后重启 Home Assistant。调试日志记录会在下一次启动期间保持开启。

{% enddetails %}

## 调试日志和诊断

当某个集成未按预期工作时，调试日志和诊断信息有助于找出原因。调试日志会详细显示该集成执行的操作。诊断信息描述该集成是如何设置的。在收集它们之前，请[检查该集成的健康状况](#checking-the-health-of-an-integration)。

### 启用调试日志记录

调试日志记录会将某个集成的详细消息写入日志。开启它，让问题再次出现，然后将其关闭以获取日志。

调试日志记录会写入许多消息，这会占用磁盘空间。在让问题再次出现后，请尽快将其关闭。

如果你重启 Home Assistant 一次，调试日志记录会保持开启，因此日志也会显示启动期间发生的情况。在下一次重启后，它会再次关闭。

1. 转到 {% my integrations title="**Settings** > **Devices & services**" %}，并选择该集成。
   - 如果问题在你设置集成时发生，则该集成尚未列出。要在添加它之前开启调试日志记录，请直接打开其页面：在你的 Home Assistant 地址后添加 `/config/integrations/integration/<domain>`。将 `<domain>` 替换为该集成文档页面地址的最后一部分。例如，对于 `https://www.home-assistant.io/integrations/hue/`，使用 `hue`。
2. 选择 **菜单** {% icon "mdi:dots-vertical" %} > **启用调试日志记录**。
   - 结果：集成页面会显示 **调试日志记录已启用**。
3. 让问题再次出现。如果你想在重现问题时实时跟踪消息，请参阅[查看集成的实时日志](#viewing-the-live-log-of-an-integration)。
   - 例如，运行失败的自动化、使用没有响应的设备，或再次[添加该集成](/home-assistant/getting-started/integration/#adding-integrations)。
4. 要获取日志，请继续执行[禁用调试日志记录并下载日志](#disabling-debug-logging-and-downloading-the-log)。

### 禁用调试日志记录并下载日志

当你关闭调试日志记录时，集成页面会提供日志供下载。该日志包含 Home Assistant 的所有消息，包括该集成的调试消息。

1. 转到 {% my integrations title="**Settings** > **Devices & services**" %}，并选择该集成。
   - 如果该集成尚未设置，请直接打开其页面，如[启用调试日志记录](#enabling-debug-logging)中所述。
2. 选择 **菜单** {% icon "mdi:dots-vertical" %} > **禁用调试日志记录**。
   - 你也可以在 **调试日志记录已启用** 旁边选择 **禁用**。
   - 结果：集成页面会显示 **调试日志已就绪**。该消息会一直保留，直到你关闭它、再次开启调试日志记录或离开页面。
3. 选择 **下载**。
   - 结果：你的浏览器会将日志保存为文件，例如 `home-assistant_<integration>_<date and time>.log`。

如果 Home Assistant 不写入日志文件（例如因为设置了 `HA_DISABLE_LOG_FILE` 环境变量），对话框会告诉你无法下载日志。

### 查看集成的实时日志

 在调试日志记录开启时，你可以实时跟踪某个集成的日志消息，而无需翻阅完整日志。
 
 先决条件：已为该集成启用调试日志记录。有关步骤，请参阅[启用调试日志记录](#enabling-debug-logging)。

1. 转到 {% my integrations title="**Settings** > **Devices & services**" %}，并选择该集成。
2. 在 **调试日志记录已启用** 旁边，选择 **显示日志**。
   - 结果：会打开 **实时日志** 对话框。它会显示自 Home Assistant 启动以来该集成及其库记录的消息，随后会在新消息到达时显示这些新消息。
3. 让问题再次出现，并观察消息。
   - 要查找消息，请使用搜索字段。
   - 要开启或关闭自动换行，请使用换行按钮。
4. 可选：要保留对话框中消息的副本，请选择 **下载**。

### 在 YAML 中设置日志级别

从 UI 启用的调试日志记录是临时的。它会在第二次重启后自动关闭。要让调试日志记录保持开启，或设置某个集成所用库的日志级别，请在 {% term "`configuration.yaml`" %} 文件中设置日志级别。有关步骤，请参阅 [Logger 集成](/home-assistant/integrations/logger/)。

### 下载诊断信息

诊断信息描述某个集成是如何设置的，例如其设置。并非所有集成都提供诊断信息。

1. 转到 {% my integrations title="**Settings** > **Devices & services**" %}，并选择该集成。
2. 在该集成的条目旁边，选择 **菜单** {% icon "mdi:dots-vertical" %} > **下载诊断信息**。
   - 如果未显示 **下载诊断信息**，则该集成不提供诊断信息。
   - 结果：你的浏览器会将诊断信息保存为文件。
