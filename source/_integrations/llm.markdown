---
description: 提供对话代理和 AI 应用用来读取信息、控制实体以及管理 Home Assistant 的 AI 工具。
ha_categories:
  - ai_voice.ai_models
ha_release: 2026.7
ha_domain: llm
---

**<abbr title="Large Language Model">LLM</abbr>** {% term integration %} 集成提供 Home Assistant 中的 {% term "AI tools" %}。AI 工具是一种函数，{% term "conversation agents" %} 和 {% term "AI apps" %} 可以用它来读取信息、控制 {% term entities %} 或管理 Home Assistant。例如，借助 AI 工具，对话代理可以告诉您客厅的温度、打开您的灯，或重新加载一个设置失败的集成。

AI 工具被分组为[集合](#sets-of-ai-tools)。您可以在对话代理的 **AI tools** 选项中选择它可以使用哪些集合。Home Assistant 之外的 AI 应用可以通过 [Model Context Protocol](/home-assistant/integrations/mcp_server/) 集成使用相同的集合。关于您可以要求 AI 用这些工具做什么，请参阅[使用 AI 配置 Home Assistant](/home-assistant/common-tasks/general/configuring-with-ai/)。

**LLM** 集成是一个内部系统集成。它作为[默认配置](/home-assistant/integrations/default_config/)的一部分加载。每个添加对话代理的 AI 集成也会加载它。您无法添加或移除它，它也没有任何选项。

## AI 工具集合

每个集合包含相关的 {% term "AI tools" %}。Home Assistant 有两个内置集合：

- **Device control**：读取和控制您向语音助手公开的 {% term entities %}。例如，它可以查看卧室温度或关闭厨房的灯。任何用户都可以使用它。
- **Home Assistant**：查看和管理 Home Assistant 本身。例如，它可以读取日志、查询过去的传感器数值，或重新加载一个设置失败的 {% term integration %}。它可以访问整个 Home Assistant，而不仅仅是公开的实体。只有管理员可以使用它。

在本页中，**Home Assistant** 集合中的工具被称为 Home Assistant AI 工具。

集成可以添加更多集合。例如，[KNX](/home-assistant/integrations/knx/) 添加了一个 **KNX** 集合，而 [Model Context Protocol Client](/home-assistant/integrations/mcp/) 会为您连接的每个服务器添加一个集合。

您可以在每个 {% term "conversation agent" %} 的 **AI tools** 选项中选择集合。例如，[Anthropic](/home-assistant/integrations/anthropic/)、[Google Gemini](/home-assistant/integrations/google_generative_ai_conversation/)、[Ollama](/home-assistant/integrations/ollama/) 和 [OpenAI](/home-assistant/integrations/openai_conversation/) 都有此选项。新的对话代理默认只启用 **Device control**。在 Ollama 中，它默认不启用任何集合。

{% important %}
**设备意外操作的风险**

**Home Assistant** AI 工具集合可以控制每个实体并更改 Home Assistant 本身。它在执行操作前不会询问您。它也不局限于您向语音助手公开的实体。如果对话代理误解了请求，它可能会关闭 {% term devices %} 或更改您无意更改的设置。

为避免这种情况：

- 仅为用于管理 Home Assistant 的对话代理选择 **Home Assistant** 集合。
- 对于日常语音控制，请使用一个单独的 {% term assistant %}，其对话代理只使用 **Device control**。具体步骤请参阅[为 Home Assistant AI 工具设置单独的助手](#setting-up-a-separate-assistant-for-the-home-assistant-ai-tools)。
{% endimportant %}

## Home Assistant AI 工具能做什么

Home Assistant {% term "AI tools" %} 可以读取每个实体的状态、您的 {% term integrations %} 的状态、您的日志以及传感器的历史记录。它们还可以读取您的自动化、脚本、场景和蓝图的配置，以及自动化和脚本的追踪记录。完整列表请参阅 [Home Assistant AI 工具列表](#list-of-home-assistant-ai-tools)。

许多 Home Assistant AI 工具只执行读取操作。会更改内容的 AI 工具可以执行以下操作：

- 在 Home Assistant 中对任何实体、设备或区域执行任何 {% term action %}。这包括您未公开的实体。例如，它们可以关闭灯、运行脚本或重启 Home Assistant。
- 添加和重新加载集成与辅助元素。它们还可以更改已设置集成的选项和连接设置。此外，它们可以为集成添加服务。例如，它们可以为 OpenAI 添加对话代理。
- 更改您家的信息。例如，它们可以更改名称、位置、时区、单位系统和 Home Assistant URL。
- 修复修复问题（当 Home Assistant 提供修复方案时）。
- 创建、更改和删除 {% term areas %}、楼层和标签。
- 更改 {% term devices %} 和 {% term entities %} 的设置。例如，它们可以重命名、禁用设备或实体，或将设备或实体移动到另一个区域。它们还可以更改实体 ID。
- 移除其集成不再提供的实体。
- 更改 **Energy** 仪表盘的设置。例如，它们可以添加太阳能电池板或移除燃气表。

[Home Assistant AI 工具列表](#list-of-home-assistant-ai-tools)中的每个条目都会说明该 AI 工具是只读取还是会更改内容。

{% important %}
**自动化停止工作的风险**

当 AI 工具删除区域、楼层或标签，或更改实体 ID 时，您的自动化和脚本不会随之更新。使用它们作为目标的自动化、脚本和语音命令将停止工作。

为避免这种情况：

- 在要求对话代理重新整理您的家之前，请先[创建备份](/home-assistant/common-tasks/general/backups/#creating-a-manual-backup)。
- 之后，更新使用了被删除的区域、楼层、标签或旧实体 ID 的自动化和脚本。
{% endimportant %}

## 谁可以使用 Home Assistant AI 工具

只有管理员可以使用 Home Assistant {% term "AI tools" %}。Home Assistant 会检查每个请求来自哪个用户账户。当您在 Home Assistant 的 {% term Assist %} 中或 {% term "Home Assistant Companion app" %} 中与 {% term "conversation agent" %} 对话时，请求来自当前登录的用户账户。

{% term "voice satellite" %} 不会登录到用户账户。例如，[Home Assistant Voice Preview Edition](/home-assistant/voice-pe/) 就是一个语音卫星。它的请求不属于任何用户。如果其对话代理选择了 **Home Assistant** 集合，则来自语音卫星的每个请求都会失败。这也会使该对话代理上的 **Device control** 停止工作。这意味着语音卫星也无法打开灯。来自非管理员用户的请求也会以同样的方式失败。

## 将 Home Assistant AI 工具添加到您的对话代理

如果只有管理员使用您的 {% term "conversation agent" %}，请使用此流程。之后，您可以询问它为什么某个 {% term integration %} 无法工作，或日志中有哪些错误。此后，该对话代理将不再适用于 {% term "voice satellites" %} 或非管理员用户。详情请参阅[谁可以使用 Home Assistant AI 工具](#who-can-use-the-home-assistant-ai-tools)。

前提条件：

- Home Assistant 中的管理员账户。
- 来自 AI 集成的对话代理。例如，[OpenAI](/home-assistant/integrations/openai_conversation/) 会添加对话代理。

要将 Home Assistant {% term "AI tools" %} 添加到您的对话代理：

1. 前往 {% my integrations title="**Settings** > **Devices & services**" %}，并选择您的 AI 集成。
   - 例如，选择 **OpenAI**。
2. 在对话代理所在的行中，选择 **Reconfigure conversation agent** {% icon "mdi:cog-outline" %}。
   - 右侧行在名称下方显示 **Conversation agent**。例如，OpenAI 将其称为 **OpenAI Conversation**。
   - 不要使用它下方的行。那些显示的是它的设备。
   - 某些集成将此按钮称为 **Configure**。
3. 在 **AI tools** 下，选择 **Home Assistant**。
   - 要继续控制您的设备，请保持 **Device control** 处于选中状态。
4. 选择 **Submit**。如果对话框显示更多选项，请再次选择 **Submit**。
   - 结果：下次与对话代理对话时，它就可以使用 Home Assistant AI 工具了。

## 为 Home Assistant AI 工具设置单独的助手

如果 {% term "voice satellites" %} 或非管理员用户使用您的 {% term assistant %}，请使用此流程。您当前的助手对他们保持不变。您将获得第二个助手，可以询问它为什么某个 {% term integration %} 无法工作。详情请参阅[谁可以使用 Home Assistant AI 工具](#who-can-use-the-home-assistant-ai-tools)。

前提条件：

- Home Assistant 中的管理员账户。
- 一个会添加对话代理的 AI 集成。例如，[OpenAI](/home-assistant/integrations/openai_conversation/) 会添加它们。

要为 Home Assistant AI 工具设置单独的助手：

1. 前往 {% my integrations title="**Settings** > **Devices & services**" %}，并选择您的 AI 集成。
   - 例如，选择 **OpenAI**。
2. 选择 **Add conversation agent**。
3. 在 **Name** 下，为新对话代理输入一个名称。
   - 例如，输入 `Home Assistant helper`。
4. 在 **AI tools** 下，选择 **Home Assistant**。
   - 如果也想用它控制您的设备，请保持 **Device control** 处于选中状态。
5. 选择 **Submit**。如果对话框显示更多选项，请再次选择 **Submit**。
6. 前往 {% my voice_assistants title="**Settings** > **Voice assistants**" %}，并选择 **Add assistant**。
7. 为助手输入一个名称。在 **Conversation agent** 下，选择您刚刚添加的对话代理。
8. 选择 **Create**。
9. 要使用新助手，请打开 Assist 对话框。在顶部，选择当前助手的名称，然后选择新助手。
   - 结果：新助手可以在 Home Assistant 和 {% term "Home Assistant Companion app" %} 的 Assist 对话框中使用 Home Assistant AI 工具。这需要您使用管理员账户登录才能生效。

## 支持的功能

### Home Assistant AI 工具列表

您不会自己调用这些工具。当您向 {% term "conversation agent" %} 提问时，它会决定调用哪些工具。您无法选择单个工具。您将整个集合交给对话代理，如[将 Home Assistant AI 工具添加到您的对话代理](#adding-the-home-assistant-ai-tools-to-your-conversation-agent)中所述。

**Home Assistant** {% term "AI tools" %} 集合包含以下章节中的 AI 工具。每个条目以工具的标题开头，后跟其 ID。{% term Assist %} 对话框会在 **Show details** 下显示该 ID。许多工具执行的操作您也可以自己在 UI 中完成，无需对话代理。在可能的情况下，条目会说明如何操作。例如，您可以核对对话代理告诉您的内容。

#### 通用 AI 工具

- **Search Home Assistant** (`search__search`)：按名称查找实体、设备、区域、楼层、标签、自动化、脚本和场景。它还可以查找已禁用的实体和设备。只读取。
  - 自己操作的方法：使用[快速搜索](/home-assistant/docs/tools/quick-search/)。
- **Render template** (`homeassistant__render_template`)：渲染[模板](/home-assistant/docs/templating/)并返回结果。模板可以读取所有 {% term entities %} 的状态和属性。只读取。
  - 自己操作的方法：使用 {% my developer_template title="**Settings** > **Tools** > **Template**" %} 下的 **Template** 标签页。
- **Get date and time** (`llm__GetDateTime`)：返回当前日期和时间。**Device control** 和 **Home Assistant** 这两个内置 AI 工具集合都有此工具。只读取。
- **Search actions** (`homeassistant__search_actions`)：查找 Home Assistant 可以执行的 {% term actions %}，包括其目标和字段。只读取。
  - 自己操作的方法：使用 {% my developer_services title="**Settings** > **Tools** > **Actions**" %} 下的 **Actions** 标签页。
- **Call action** (`homeassistant__call_action`)：执行一个动作，如果有响应则返回响应。会更改内容。
  - 自己操作的方法：使用 {% my developer_services title="**Settings** > **Tools** > **Actions**" %} 下的 **Actions** 标签页。
  - 查看对话代理执行了哪些动作：前往 **Settings** > **Tools** > **Action history**。

#### 集成 AI 工具

- **Search available integrations** (`config__search_integrations`)：搜索可以从 UI 设置的集成和辅助元素，包括您尚未添加的。它可以按类别筛选。例如，它可以只列出辅助元素。只读取。
  - 自己操作的方法：在 {% my integrations title="**Settings** > **Devices & services**" %} 下选择 **Add integration**。
- **Get config entries** (`config__get_config_entries`)：列出已设置的 {% term integrations %} 和辅助元素，包括它们的状态（如已加载或设置失败）以及错误原因。它可以按集成和状态筛选。某些集成会添加多个服务。每个服务在集成页面上都有自己的按钮。例如，[OpenAI](/home-assistant/integrations/openai_conversation/) 有 **Add conversation agent**。对于这些集成，它还会列出您添加的服务。只读取。
  - 自己操作的方法：前往 {% my integrations title="**Settings** > **Devices & services**" %}。
- **Reload config entry** (`config__reload_config_entry`)：重新加载一个已设置的集成。例如，在出现临时连接错误后它会有帮助。会更改内容。
  - 自己操作的方法：在 {% my integrations title="**Settings** > **Devices & services**" %} 下的集成页面上，在集成条目上选择 **Menu** {% icon "mdi:dots-vertical" %} > **Reload**。
- **Get config flows in progress** (`config__get_flows_in_progress`)：列出 Home Assistant 自行启动并正在等待您的流程。例如，它列出 Home Assistant 发现的设备，以及要求您重新登录的集成。只读取。
  - 自己操作的方法：前往 {% my integrations title="**Settings** > **Devices & services**" %}。发现的设备和需要您关注的集成会显示在顶部。
- **Start configuration flow** (`config__start_flow`)：开始添加集成或辅助元素。它还可以开始更改已设置集成的选项或其连接设置。例如，连接设置可以是主机名或密码。它还可以为集成添加服务。例如，它可以为 OpenAI 添加对话代理。它还可以更改您添加的服务的设置。会更改内容。
  - 自己操作的方法：在 {% my integrations title="**Settings** > **Devices & services**" %} 下，选择 **Add integration**。要更改已设置的集成，请打开集成页面。要更改选项，请在集成条目上选择 **Configure**。要更改连接设置，请选择 **Menu** {% icon "mdi:dots-vertical" %} > **Reconfigure**。
- **Configure flow step** (`config__configure_flow`)：完成 **Start configuration flow** 启动的流程或 **Get config flows in progress** 发现的流程的各个步骤。它会填写每个步骤的字段并在菜单中选择选项。它还可以取消流程。会更改内容。
  - 自己操作的方法：填写添加或更改集成时打开的对话框。

#### 区域、楼层和标签 AI 工具

要查找区域、楼层或标签，对话代理会先使用 **Search Home Assistant**。

- **Get area settings** (`config__get_area_settings`)：返回 {% term area %} 的设置。这些设置包括名称、别名、楼层、图标、标签，以及显示该区域温度和湿度的传感器。只读取。
  - 自己操作的方法：参阅[编辑区域](/home-assistant/docs/organizing/areas/#editing-an-area)。
- **Create area** (`config__create_area`)：创建一个区域，其设置与 **Get area settings** 返回的设置相同。会更改内容。
  - 自己操作的方法：参阅[创建区域](/home-assistant/docs/organizing/areas/#creating-an-area)。
- **Update area settings** (`config__update_area_settings`)：更改区域的设置。它只更改被要求更改的设置。会更改内容。
  - 自己操作的方法：参阅[编辑区域](/home-assistant/docs/organizing/areas/#editing-an-area)。
- **Delete area** (`config__delete_area`)：删除一个区域。其设备和实体会保留，但不再属于任何区域。会更改内容。
  - 自己操作的方法：参阅[删除区域](/home-assistant/docs/organizing/areas/#deleting-an-area)。
- **Get floor settings** (`config__get_floor_settings`)：返回[楼层](/home-assistant/docs/organizing/floors/)的设置。这些设置包括名称、别名、图标和层级。层级是楼层的编号。例如，`0` 是地面楼层，`-1` 是其下一层。如果楼层没有图标，层级将决定其默认图标。只读取。
  - 自己操作的方法：前往 {% my areas title="**Settings** > **Areas, labels & zones**" %}。在楼层旁边，选择 **Menu** {% icon "mdi:dots-vertical" %} > **Edit floor**。
- **Create floor** (`config__create_floor`)：创建一个楼层，其设置与 **Get floor settings** 返回的设置相同。会更改内容。
  - 自己操作的方法：参阅[创建楼层](/home-assistant/docs/organizing/floors/#creating-a-floor)。
- **Update floor settings** (`config__update_floor_settings`)：更改楼层的设置。它只更改被要求更改的设置。会更改内容。
  - 自己操作的方法：前往 {% my areas title="**Settings** > **Areas, labels & zones**" %}。在楼层旁边，选择 **Menu** {% icon "mdi:dots-vertical" %} > **Edit floor**。
- **Delete floor** (`config__delete_floor`)：删除一个楼层。其区域会保留，但不再属于任何楼层。会更改内容。
  - 自己操作的方法：参阅[删除楼层](/home-assistant/docs/organizing/floors/#deleting-a-floor)。
- **Get label settings** (`config__get_label_settings`)：返回[标签](/home-assistant/docs/organizing/labels/)的设置。这些设置包括名称、颜色、图标和描述。只读取。
  - 自己操作的方法：前往 {% my labels title="**Settings** > **Areas, labels & zones** > **Labels**" %}。列表会显示您的标签。对于每个标签，它会显示其颜色、图标和描述。
- **Create label** (`config__create_label`)：创建一个标签，其设置与 **Get label settings** 返回的设置相同。会更改内容。
  - 自己操作的方法：参阅[创建标签](/home-assistant/docs/organizing/labels/#creating-a-label)。
- **Update label settings** (`config__update_label_settings`)：更改标签的设置。它只更改被要求更改的设置。会更改内容。
  - 自己操作的方法：前往 {% my labels title="**Settings** > **Areas, labels & zones** > **Labels**" %}，并选择该标签。
- **Delete label** (`config__delete_label`)：删除一个标签。该标签会从所有带有它的对象中移除。会更改内容。
  - 自己操作的方法：参阅[删除标签](/home-assistant/docs/organizing/labels/#deleting-a-label)。

#### 设备和实体 AI 工具

要查找设备或实体，对话代理会先使用 **Search Home Assistant**。

- **Get device settings** (`config__get_device_settings`)：返回 {% term device %} 的设置。这些设置包括来自集成的名称、您为它起的名称、区域、标签，以及设备是否被禁用。它还会返回制造商和型号。[子设备](/home-assistant/docs/configuration/customizing-entities/#parent-and-child-devices)没有制造商和型号。对于子设备，它还会返回其父设备的 ID。只读取。
  - 自己操作的方法：前往 {% my devices title="**Settings** > **Devices & services** > **Devices**" %}，并选择该设备。
- **Update device settings** (`config__update_device_settings`)：更改设备的名称、区域和标签。它还可以禁用或启用设备。禁用设备也会禁用其实体。它只更改被要求更改的设置。会更改内容。
  - 自己操作的方法：参阅[重命名设备](/home-assistant/docs/configuration/customizing-entities/#renaming-a-device)和[将设备或实体分配到区域](/home-assistant/docs/organizing/areas/#assigning-a-device-or-entity-to-an-area)。
- **Get entity settings** (`config__get_entity_settings`)：返回 {% term entity %} 的设置。这些设置包括名称、图标、区域、设备类别、别名和标签。它们还会显示实体是否被隐藏或禁用。对于传感器，它还会返回单位和保留的小数位数。只读取。
  - 自己操作的方法：前往 {% my entities title="**Settings** > **Devices & services** > **Entities**" %}，选择该实体，然后选择 **Settings** {% icon "mdi:cog-outline" %}。
- **Update entity settings** (`config__update_entity_settings`)：更改实体的名称、图标、区域、设备类别、别名和标签。它还可以隐藏或显示实体，以及禁用或启用实体。它还可以更改实体 ID。对于传感器，它可以更改单位和保留的小数位数。它只更改被要求更改的设置。会更改内容。
  - 如果它更改了实体 ID，使用旧实体 ID 的自动化和脚本不会随之更新。
  - 如果它启用了一个实体，Home Assistant 会重新加载集成以添加该实体。某些集成则需要重启 Home Assistant。
  - 自己操作的方法：参阅[更改实体的属性](/home-assistant/docs/configuration/customizing-entities/#changing-the-attributes-of-an-entity)。
- **Remove entity** (`config__remove_entity`)：移除其集成不再提供的实体。例如，您已移除的设备的实体。它无法移除集成仍在提供的实体。会更改内容。
  - 自己操作的方法：在 {% my entities title="**Settings** > **Devices & services** > **Entities**" %} 下，选择该实体，然后选择 **Settings** {% icon "mdi:cog-outline" %} > **Delete**。
#### 自动化、脚本、场景、蓝图和跟踪的 AI 工具

这些 AI 工具只读取数据。它们无法更改、运行或开关你的自动化、脚本和场景。

- **列出自动化**（`automation__list_automations`）：按名称列出你的{% term automations %}。对于每个自动化，它会返回其是开启还是关闭、上次触发的时间，以及其描述、区域、分类和标签。配置中有错误的自动化不可用。仅读取。
  - 自己操作：前往 {% my automations title="**设置** > **自动化与场景**" %}。列表会显示你的自动化。对于每个自动化，它会显示上次触发的时间以及是开启还是关闭。
- **获取自动化配置**（`automation__get_config`）：返回一个自动化的触发器、条件和动作。如果该自动化使用[蓝图](/home-assistant/docs/automation/using_blueprints/)，它会返回所使用的蓝图以及你输入的输入项，而不是蓝图本身的内容。要读取蓝图本身，对话代理会使用**获取蓝图**。仅读取。
  - 自己操作：请参阅[在 YAML 中编辑自动化](/home-assistant/docs/automation/editor/#editing-an-automation-in-yaml)。
- **列出脚本**（`script__list_scripts`）：按名称列出你的{% term scripts %}。对于每个脚本，它会返回其是否正在运行、上次运行的时间，以及其描述、区域、分类和标签。配置中有错误的脚本不可用。仅读取。
  - 自己操作：前往 {% my scripts title="**设置** > **自动化与场景** > **脚本**" %}。列表会显示你的脚本。
- **获取脚本配置**（`script__get_config`）：返回一个脚本的字段和动作。如果该脚本使用蓝图，它会返回所使用的蓝图以及你输入的输入项。仅读取。
  - 自己操作：前往 {% my scripts title="**设置** > **自动化与场景** > **脚本**" %}，打开该脚本。然后选择**菜单** {% icon "mdi:dots-vertical" %} > **在 YAML 中编辑**。
- **列出场景**（`scene__list_scenes`）：按名称列出你的{% term scenes %}。对于每个场景，它会返回上次激活的时间，以及其区域、分类和标签。仅读取。
  - 自己操作：前往 {% my scenes title="**设置** > **自动化与场景** > **场景**" %}。列表会显示你的场景。对于每个场景，它会显示上次激活的时间。
- **获取场景配置**（`scene__get_config`）：返回一个场景为每个实体设置的状态和属性。它只适用于你在 Home Assistant 中创建的场景，不适用于来自集成的场景。仅读取。
  - 自己操作：请参阅[在 YAML 编辑器中编辑场景](/home-assistant/docs/scene/#editing-a-scene-in-the-yaml-editor)。
- **列出蓝图**（`blueprint__list_blueprints`）：按类型和名称列出你的蓝图。对于每个蓝图，它会返回其类型（例如自动化或脚本）及其文件路径。对话代理会将这两者与**获取蓝图**一起使用。如果蓝图包含这些信息，它还会返回其描述、作者以及你导入它的来源地址。对于加载失败的蓝图，它会返回错误。仅读取。
  - 自己操作：前往 {% my blueprints title="**设置** > **自动化与场景** > **蓝图**" %}。列表会显示你的蓝图。对于每个蓝图，它会显示其类型和文件名。
- **获取蓝图**（`blueprint__get_blueprint`）：返回一个蓝图的 YAML。这包括其输入项，以及使用这些输入项的触发器、条件和动作。仅读取。
- **列出跟踪**（`trace__list_traces`）：列出一个自动化或脚本存储的跟踪记录，最新的在前。对于每条跟踪，它会返回运行开始和结束的时间、结束方式、触发原因以及任何错误。默认情况下，Home Assistant 保留最近 5 条跟踪。仅读取。
  - 某些触发器在检测到变化但未启动自动化时也会存储跟踪。在 UI 中，这些跟踪被标记为**未触发**。AI 工具也会列出它们。
  - 你在 YAML 中创建的自动化需要一个 `id` 才能存储其跟踪。详情请参阅[在 YAML 中创建的自动化的跟踪](/home-assistant/docs/automation/testing/#traces-of-automations-created-in-yaml)。
  - 自己操作：请参阅[查看自动化的跟踪](/home-assistant/docs/automation/testing/#viewing-the-traces-of-an-automation)。
- **获取跟踪**（`trace__get_trace`）：按运行顺序返回一个自动化或脚本某次运行的每个步骤。对于每个步骤，它会返回结果、任何错误以及发生变化的变量。这有助于找出自动化为什么没有按预期执行。仅读取。
  - 自己操作：请参阅[查看自动化的跟踪](/home-assistant/docs/automation/testing/#viewing-the-traces-of-an-automation)。

#### 系统 AI 工具

- **获取系统信息**（`system_health__get_system_info`）：返回安装类型、CPU 架构、时区，以及 Home Assistant Core、前端、Python、操作系统和 Supervisor 的版本。例如，你可以用它来填写错误报告。仅读取。
  - 自己操作：在 {% my repairs title="**设置** > **系统** > **修复**" %} 下，选择**菜单** {% icon "mdi:dots-vertical" %} > **系统信息**。
- **获取已安装的应用**（`hassio__get_apps`）：列出你已安装的应用，包括其版本、是否有可用更新以及是否正在运行。它仅在 {% term "Home Assistant Operating System" %} 和 {% term "Home Assistant Supervised" %} 安装上可用。仅读取。
  - 自己操作：前往 {% my supervisor title="**设置** > **应用**" %}。
- **获取核心配置**（`config__get_core_config`）：返回关于你家的信息。这包括名称、位置和海拔、家庭地理位置区域的半径、时区、国家、货币、语言和单位系统。它还返回 Home Assistant 的 URL。仅读取。
  - 自己操作：前往 {% my general title="**设置** > **系统** > **家庭信息**" %}。关于 URL，请前往 {% my network title="**设置** > **系统** > **网络**" %}。
- **更新核心配置**（`config__update_core_config`）：更改关于你家的信息和 Home Assistant 的 URL。它只更改被要求更改的设置。如果它更改了单位系统，你的传感器的单位也会随之更改。你自己设置的单位保持不变。会更改内容。
  - 自己操作：前往 {% my general title="**设置** > **系统** > **家庭信息**" %}。关于 URL，请前往 {% my network title="**设置** > **系统** > **网络**" %}。
- **获取修复问题**（`repairs__get_issues`）：列出 Home Assistant 发现的问题及其严重程度。例如，问题可以是一个损坏的自动化或一个有问题的设备。它还包括你忽略的问题，并显示哪些问题 Home Assistant 可以修复。仅读取。
  - 自己操作：前往 {% my repairs title="**设置** > **系统** > **修复**" %}。
- **启动修复流程**（`repairs__start_fix_flow`）：开始修复一个修复问题。它只适用于 Home Assistant 可以修复的问题。**获取修复问题**会显示哪些是这些问题。会更改内容。
  - 某些修复有一个需要你的浏览器的步骤。例如，你需要登录一个账户。当修复进行到这样的步骤时，AI 工具会取消修复。请自己在 {% my repairs title="**设置** > **系统** > **修复**" %} 下修复这些问题。
- **配置修复流程步骤**（`repairs__configure_fix_flow`）：完成由**启动修复流程**启动的修复的各个步骤。它会填写每个步骤的字段并在菜单中选择选项。它也可以取消修复。会更改内容。
  - 自己操作：填写选择该问题时打开的对话框。

#### 历史和日志 AI 工具

- **搜索统计**（`history__search_statistics`）：按名称、实体的别名或 ID 查找统计信息。这包括没有实体的统计信息。它可以按单位类型过滤，例如能量或功率。它还可以按统计类型过滤。例如，它可以只查找递增计数的仪表（如电能表），或只查找测量值（如温度）。对于每个统计，它会返回其 ID、名称和单位。对话代理会将该 ID 与**获取历史**或**更新能源偏好**一起使用。仅读取。
  - 自己操作：前往 {% my tools_statistics title="**设置** > **工具** > **统计**" %}。
- **获取历史**（`history__get_history`）：返回统计信息，而不是单个状态变化。例如，它可以返回每 5 分钟或每小时的平均、最低和最高温度。它适用于有统计信息的实体，例如具有状态类别的传感器。它也适用于集成在没有实体的情况下添加的统计信息。例如，[Opower](/home-assistant/integrations/opower/) 集成就是这样添加你公用事业的能源使用情况的。仅读取。
  - 自己操作：使用 {% my history title="**历史**" %} 面板。
- **获取系统日志条目**（`system_log__get_entries`）：返回系统日志中最近的错误和警告。它不包括信息或调试消息。它可以按级别和集成过滤。仅读取。
  - 自己操作：前往 {% my logs title="**设置** > **系统** > **日志**" %}。
- **获取日志**（`system_log__get_logs` 或 `hassio__get_logs`）：读取一个时间窗口内的完整日志。这包括信息和调试消息（如果 Home Assistant 记录了它们）。看起来像凭据的值会被遮蔽。仅读取。
  - 在 {% term "Home Assistant Operating System" %} 和 {% term "Home Assistant Supervised" %} 安装上，ID 是 `hassio__get_logs`。它还读取 Supervisor、操作系统、DNS、音频和多播插件的日志，以及你的应用的日志。
  - 在 {% term "Home Assistant Container" %} 安装以及其他没有 Supervisor 的安装上，ID 是 `system_log__get_logs`。它只读取 Home Assistant 日志，并且需要日志文件。
  - 自己操作：在 {% my logs title="**设置** > **系统** > **日志**" %} 下，选择**菜单** {% icon "mdi:dots-vertical" %} > **显示原始日志**。

#### 能源 AI 工具

- **获取能源偏好**（`energy__get_preferences`）：返回[能源仪表盘](/home-assistant/docs/energy/)的设置。这些是你的电网连接、太阳能电池板、家用电池以及燃气和水表。它们还包括你的[家庭用电](/home-assistant/docs/energy/home-consumption/)的仪表（如果你添加了一个）。它还返回你跟踪其电力、燃气或水使用情况的设备。仅读取。
  - 自己操作：前往 {% my config_energy title="**设置** > **仪表盘** > **能源**" %}。
- **更新能源偏好**（`energy__update_preferences`）：更改**能源**仪表盘的设置。它会用它更改的每个列表（例如太阳能电池板列表）替换为新列表。如果对话代理遗漏了该列表中的某一项，该项将被移除。它未更改的列表保持不变。之后，它会返回新的设置，以及 Home Assistant 在其中发现的任何问题。会更改内容。
  - 自己操作：前往 {% my config_energy title="**设置** > **仪表盘** > **能源**" %}。

### 设备控制 AI 工具列表

**设备控制**中的{% term "AI tools" %}取决于你向语音助手公开了什么。大多数 AI 工具只有在你至少公开了一个它们可以控制的{% term entity %}时才会出现。例如，**设置灯光**只有在你公开了一个灯时才会出现。除非条目另有说明，否则 AI 工具只能访问你公开的实体。关于如何公开实体，请参阅[向语音助手公开实体](/home-assistant/voice_control/voice_remote_expose_devices/)。

#### 通用 AI 工具

无论你公开哪些实体，**设备控制**都有以下 AI 工具。{% term "AI apps" %} 可以获得除**计划命令**之外的所有工具。

- **获取实时上下文**（`homeassistant__GetLiveContext`）：返回你公开的实体的当前状态。例如，它可以检查灯是否开启，或客厅的温度是多少。
- **获取日期和时间**（`llm__GetDateTime`）：返回当前日期和时间。
- **打开**（`intent__HassTurnOn`）：打开、开启或按下一个实体。对于锁，它会将其上锁。
- **关闭**（`intent__HassTurnOff`）：关闭或合上一个实体。对于锁，它会将其解锁。
- **取消所有计时器**（`intent__HassCancelAllTimers`）：取消所有[语音计时器](/home-assistant/voice_control/builtin_sentences/#timers)。它也可以只取消一个区域内的语音计时器。
- **广播消息**（`assist_satellite__broadcast`）：在你的其他可以播放公告的{% term "voice satellites" %}上播放一条消息。它也能到达你没有公开的语音卫星。它可以只在某个区域或某个楼层播放消息。例如，你可以说*告诉厨房晚饭准备好了*。
  - 要了解哪些语音卫星会收到消息，请参阅[广播](/home-assistant/voice_control/builtin_sentences/#broadcasting)。
- **计划命令**（`intent__schedule_command`）：在延迟后运行一个命令。例如，你可以说*5 分钟后关闭客厅的灯*。它也适用于不支持语音计时器的地方。例如，它适用于 Home Assistant 中的{% term Assist %}对话框。
  - 当延迟结束时，{% term "conversation agent" %} 会在新的对话中运行该命令。它不会记住之前的对话。
  - 只有对话代理可以使用此工具。{% term "AI apps" %} 不能。

#### 语音计时器 AI 工具

当你与支持语音计时器的{% term "voice satellite" %}对话时，**设备控制**还具有以下 AI 工具。例如，[Home Assistant Voice Preview Edition](/home-assistant/voice-pe/) 支持语音计时器。

- **启动计时器**（`intent__HassStartTimer`）：启动一个语音计时器。
- **取消计时器**（`intent__HassCancelTimer`）：取消一个语音计时器。
- **增加计时器时间**（`intent__HassIncreaseTimer`）：为一个语音计时器增加时间。
- **减少计时器时间**（`intent__HassDecreaseTimer`）：从一个语音计时器中减少时间。
- **暂停计时器**（`intent__HassPauseTimer`）：暂停一个语音计时器。
- **恢复计时器**（`intent__HassUnpauseTimer`）：恢复一个已暂停的语音计时器。
- **获取计时器状态**（`intent__HassTimerStatus`）：返回你的语音计时器还剩多少时间。

#### 按实体类型划分的 AI 工具

当你至少公开了一个以下类型的实体时，**设备控制**还具有该类型的 AI 工具：

- 窗帘和阀门：
  - **设置位置**（`intent__HassSetPosition`）：设置窗帘或阀门的位置。例如，它可以将百叶窗打开一半。
  - **停止移动**（`intent__HassStopMoving`）：停止正在移动的窗帘或阀门。
- 灯光：
  - **设置灯光**（`light__HassLightSet`）：设置灯的亮度、颜色或色温。
- 气候设备：
  - **设置温度**（`climate__HassClimateSetTemperature`）：设置目标温度。
- 风扇：
  - **设置风扇速度**（`fan__HassFanSetSpeed`）：以百分比设置风扇的速度。
- 加湿器：
  - **设置湿度**（`humidifier__HassHumidifierSetpoint`）：设置目标湿度。
  - **设置加湿器模式**（`humidifier__HassHumidifierMode`）：设置加湿器的模式。
- 媒体播放器：
  - **暂停媒体**（`media_player__HassMediaPause`）和**恢复媒体**（`media_player__HassMediaUnpause`）：暂停和恢复播放。
  - **下一曲**（`media_player__HassMediaNext`）和**上一曲**（`media_player__HassMediaPrevious`）：跳到下一个项目，或重新播放上一个项目。
  - **设置音量**（`media_player__HassSetVolume`）：以百分比设置音量。
  - **调整音量**（`media_player__HassSetVolumeRelative`）：调高或调低音量。
  - **静音播放器**（`media_player__HassMediaPlayerMute`）和**取消静音播放器**（`media_player__HassMediaPlayerUnmute`）：静音和取消静音媒体播放器。
  - **搜索媒体**（`media_player__search_media`）和**播放媒体**（`media_player__play_media`）：在媒体播放器中搜索音乐或其他媒体，并播放结果。这些 AI 工具只有在你公开的其中一个媒体播放器支持搜索和播放媒体时才会出现。
- 吸尘器：
  - **启动吸尘器**（`vacuum__HassVacuumStart`）：启动吸尘器。
  - **吸尘器返回基站**（`vacuum__HassVacuumReturnToBase`）：让吸尘器返回其基站。
  - **清扫区域**（`vacuum__HassVacuumCleanArea`）：让吸尘器清扫一个区域。这只有在你将吸尘器的分区映射到区域后才有效。步骤请参阅[将吸尘器区域映射到 Home Assistant 区域](/home-assistant/integrations/vacuum/#mapping-your-vacuum-areas-to-home-assistant-areas)。
- 割草机：
  - **开始割草**（`lawn_mower__HassLawnMowerStartMowing`）：启动割草机。
  - **割草机返回充电座**（`lawn_mower__HassLawnMowerDock`）：让割草机返回其充电座。
- 待办事项列表：
  - **获取待办事项列表项**（`todo__get_items`）：返回待办事项列表中的项目。默认情况下，它只返回未完成的项目。
  - **添加待办事项列表项**（`todo__HassListAddItem`）：向待办事项列表添加一个项目。
  - **完成待办事项列表项**（`todo__HassListCompleteItem`）：将待办事项列表中的一个项目标记为已完成。
  - **移除待办事项列表项**（`todo__HassListRemoveItem`）：从待办事项列表中移除项目。
- 日历：
  - **获取日历事件**（`calendar__get_events`）：返回日历中今天或未来 7 天的事件。

#### 来自你的脚本的 AI 工具

你自己的脚本也可以成为 AI 工具：

- 你公开的每个{% term script %}都会成为它自己的 AI 工具。其 ID 以 `script__` 开头，后跟脚本的 ID。该脚本也可以控制你没有公开的实体。详情请参阅[向使用 AI 的对话代理公开脚本](/home-assistant/voice_control/exposing_scripts_to_llms/)。
- 每个[意图脚本](/home-assistant/integrations/intent_script/)都会成为它自己的 AI 工具。其 ID 以 `intent_script__` 开头，后跟意图名称。在 ID 中，字母和数字以外的字符会变成下划线。如果意图脚本只适用于某些类型的实体，则只有在你公开了该类型的实体时它才会出现。

## 已知限制
### 访问 AI 工具

- 只有管理员才能使用 Home Assistant 的 {% term "AI tools" %}。没有管理员账户的请求会失败。例如，来自 {% term "voice satellite" %} 的请求会失败，来自非管理员用户的请求也会失败。这也会使该 {% term "conversation agent" %} 上的**设备控制**失效，因为该代理无法准备它的任何一组 AI 工具。
- [Home Assistant Link](/home-assistant/integrations/cloud/) 的 **Home Assistant Link** 对话代理无法使用 Home Assistant AI 工具。它始终使用**设备控制**。

### 实体历史

- **获取历史**返回的是统计数据，而不是单个状态变化。没有统计数据的 {% term Entities %} 对此工具而言没有历史记录。例如，开关没有统计数据，没有[状态类别](/home-assistant/integrations/sensor/#state-class)的传感器也没有。有关统计数据的运作方式，请参阅[长期统计数据](/home-assistant/docs/configuration/long-term-statistics/)。

### 日志和凭据

- 在 {% term "Home Assistant Container" %} 安装以及其他没有 Supervisor 的安装中，**获取日志**需要 Home Assistant 日志文件。如果 Home Assistant 没有写入日志文件，则此工具不可用。例如，`HA_DISABLE_LOG_FILE` 环境变量会关闭日志文件。
- **获取日志**会遮蔽看起来像凭据的值，例如令牌、密码和 API 密钥。它无法识别所有凭据，因此日志中的其他机密信息仍可能到达 AI 提供商。

### 计划命令

- 你无法取消、暂停或更改已计划的命令。
- 如果 Home Assistant 在延迟结束前重启，该命令将不会运行。
- 你听不到结果。如果命令失败，Home Assistant 会在[日志](/home-assistant/common-tasks/general/logs/)中写入一条警告。

## 故障排除

{% details "The conversation agent answers “Error preparing LLM API”" %}

### 症状："Error preparing LLM API"

当你与 {% term "conversation agent" %} 对话时，它没有按你的要求执行，而是回答 "Error preparing LLM API"。

#### 描述

对话代理无法准备它的 {% term "AI tools" %} 组。这种情况发生在以下情形中：

- 对话代理拥有 Home Assistant AI 工具，而请求并非来自管理员。例如，请求来自 {% term "voice satellite" %}，或来自非管理员用户。在这种情况下，此对话代理上的**设备控制**也无法工作。
- 对话代理使用的某组 AI 工具已不存在。例如，你移除了添加它的 {% term integration %}。

#### 解决方法

Home Assistant AI 工具仅对管理员有效。你无法将它们提供给其他用户或语音卫星。如果语音卫星或非管理员用户使用此对话代理，请从中移除 Home Assistant AI 工具：

1. 前往 {% my integrations title="**Settings** > **Devices & services**" %}，并选择你的 AI 集成。
2. 在对话代理所在行，选择**重新配置对话代理** {% icon "mdi:cog-outline" %}。
   - 在某些集成中，此按钮名为 **Configure**。
3. 在 **AI tools** 下，清除 **Home Assistant**。
   - 若要继续通过此对话代理控制你的设备，请确保已选中**设备控制**。
4. 选择**提交**。如果对话框显示更多选项，请再次选择**提交**。
   - 结果：对话代理再次控制你的设备，对所有使用它的用户均如此。

若要自己继续使用 Home Assistant AI 工具，请为它们设置一个单独的助手。具体步骤请参阅[为 Home Assistant AI 工具设置单独的助手](#setting-up-a-separate-assistant-for-the-home-assistant-ai-tools)。

如果你移除了添加某组 AI 工具的集成，请按上文步骤 1 和 2 所述打开对话代理的设置。然后选择**提交**。如果对话框显示更多选项，请再次选择**提交**。设置中只显示仍然存在的 AI 工具组，因此保存设置会移除缺失的那组。

{% enddetails %}

{% details "Get history: “No statistics are recorded for this ID”" %}

### 症状：对话代理无法告诉你实体的历史值

你向 {% term "conversation agent" %} 询问某个 {% term entity %} 的历史值，但它无法回答。在 {% term Assist %} 对话框的**显示详情**下，`history__get_history` 的结果显示 "No statistics are recorded for this ID."。

#### 描述

**获取历史**只读取统计数据，而不是单个状态变化。只有当实体随时间测量某些内容时（例如温度传感器或电表），它才有统计数据。其他实体没有统计数据。例如，开关就没有。有关统计数据的运作方式，请参阅[长期统计数据](/home-assistant/docs/configuration/long-term-statistics/)。

#### 解决方法

- 若要自己查看实体的历史状态，请使用 {% my history title="**History**" %} 面板。
- 如果该实体是应该有统计数据的传感器，请在 {% my developer_statistics title="**Settings** > **Tools** > **Statistics**" %} 下检查是否存在问题。有关如何修复，请参阅[修复统计数据问题](/home-assistant/docs/tools/dev-tools/#fixing-a-statistics-issue)。

{% enddetails %}
