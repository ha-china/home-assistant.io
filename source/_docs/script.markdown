---
title: "脚本"
description: "脚本是一组已保存的步骤，Home Assistant 会在您启动它时运行这些步骤。了解何时使用脚本，以及如何创建、运行脚本和从自动化中启动脚本。"
related:
  - docs: /integrations/script/
    title: 脚本集成
  - docs: /docs/automation/building-blocks/
    title: 构建模块
  - docs: /docs/automation/which-tool-to-use/
    title: 使用哪个工具
---

{% term script %}（脚本）是一组已保存的步骤，Home Assistant 会在您启动它时运行这些步骤。例如，一个“早上好”脚本可以打开灯光、启动咖啡机并播报天气。与 {% term automation %}（自动化）不同，脚本没有触发器，也没有在启动前需要检查的条件。一旦启动，它就会立即运行其步骤：可以从仪表盘、通过 Assist、从自动化或从另一个脚本启动。如果脚本只应在某些情况下继续运行，它可以将检查条件作为其中一个步骤，使用[**条件**](/home-assistant/building-blocks/condition/)构建模块。

脚本的步骤与您在自动化中使用的动作和构建模块相同。关于步骤如何运行，请参阅[构建模块](/home-assistant/docs/automation/building-blocks/)。关于所有动作，请参阅[动作列表](/home-assistant/actions/)。关于脚本实体、YAML 中的脚本以及启动或停止脚本的动作，请参阅[脚本集成](/home-assistant/integrations/script/)。

## 何时使用脚本

当您想多次使用相同的步骤，或者单独控制它们时，脚本非常有用：

- 从多个地方启动相同的步骤
  - 例如，7:00 的自动化、仪表盘上的按钮和 Assist 都可以启动同一个早晨例程。您只需在一个地方维护这些步骤。
- 每次使用不同的值
  - 借助[字段](#fields)，一个脚本可以覆盖多种情况，例如，工作日等待 5 分钟，周末等待 20 分钟。
- 单独停止步骤
  - 您可以使用[**关闭脚本**](/home-assistant/actions/script.turn_off/)停止正在运行的脚本，而无需更改启动它的自动化。
- 获取返回结果
  - 脚本可以[返回响应](#returning-a-response)，供自动化随后使用，例如在通知中。

如果这些步骤只需要在一个自动化中使用，您可以直接将它们添加到自动化中。为此您不需要脚本。

## 创建脚本

您可以在脚本编辑器中创建和编辑脚本。添加脚本的步骤，保存它，并为其命名。

1. 前往 {% my scripts title="**设置** > **自动化与场景** > **脚本**" %}。
2. 选择**创建脚本**，然后选择**创建新脚本**。
   - 若要从 {% term blueprint %}（蓝图）开始，请选择**从蓝图创建**。
3. 在**序列**下，选择**添加动作**，并添加脚本的步骤。
4. 选择**保存**。
5. 为脚本输入**名称**。
   - 可选：选择**添加图标**或**添加描述**，或者添加区域、分类或标签。
6. 选择**保存**。

### 更改名称、图标或描述

您可以在不更改脚本步骤的情况下更改脚本的名称、图标和描述。

1. 前往 {% my scripts title="**设置** > **自动化与场景** > **脚本**" %}，并打开该脚本。
2. 选择**菜单** {% icon "mdi:dots-vertical" %} > **重命名**。
3. 更改名称、图标或描述，然后选择**重命名**。

### 更改实体 ID

实体 ID 是模板、YAML 和其他自动化引用脚本的方式，例如 `script.wake_up`。重命名脚本后，您可能希望其实体 ID 与新名称匹配，以便更容易识别。

更改实体 ID 不会更改脚本动作的名称。该动作保留脚本首次保存时的键。例如，如果您将 `script.wake_up` 更改为 `script.good_morning`，动作仍然是 `script.wake_up`。

1. 前往 {% my scripts title="**设置** > **自动化与场景** > **脚本**" %}，并打开该脚本。
2. 选择**菜单** {% icon "mdi:dots-vertical" %} > **设置**。
3. 更改**实体 ID**，然后选择**更新**。

## 运行脚本

当您运行脚本时，Home Assistant 会依次执行其步骤。您可以通过多种方式启动脚本：

- 从脚本编辑器
  - 选择**菜单** {% icon "mdi:dots-vertical" %} > **运行脚本**。如果脚本有[字段](#fields)，会先弹出对话框要求输入它们的值。
- 从仪表盘
  - 将脚本添加到卡片中，例如[实体卡片](/home-assistant/dashboards/entities/)，然后选择**运行**。
- 通过 Assist
  - [将脚本暴露给 Assist](/home-assistant/voice_control/voice_remote_expose_devices/)，然后让 Assist 按名称运行它。
- 从自动化或另一个脚本
  - 将脚本添加为动作。详情请参阅[从自动化或另一个脚本启动脚本](#starting-a-script-from-an-automation-or-another-script)。

## 删除脚本

如果您不再需要某个脚本，可以将其删除。此操作无法撤销。

1. 前往 {% my scripts title="**设置** > **自动化与场景** > **脚本**" %}，并打开该脚本。
2. 选择**菜单** {% icon "mdi:dots-vertical" %} > **删除**。
3. 选择**删除**以确认。

要一次删除多个脚本：

1. 前往 {% my scripts title="**设置** > **自动化与场景** > **脚本**" %}。
2. 选择 {% icon "mdi:format-list-checks" %} **进入选择模式**按钮。
3. 选择您要删除的脚本。
4. 选择**操作** {% icon "mdi:dots-vertical" %} > **删除所选**。
5. 选择**删除**以确认。
   - 结果：所选脚本将被永久删除。
   - 只有存储在 `scripts.yaml` 中的脚本才能被删除。您在 UI 中创建的脚本就存储在那里。如果某些脚本无法删除，**删除失败**对话框会告诉您有多少个。其他脚本仍会被删除。

<a id="fields"></a>

## 关于脚本中的字段

字段让脚本在启动时请求输入，例如，等待多少分钟或打开哪盏灯。当您运行脚本，或将其作为动作添加到自动化中时，编辑器会为每个字段显示一个输入框。在脚本的步骤中，您可以在模板中使用字段的值，通过其字段键，例如 `{{ minutes }}`。

### 向脚本添加字段

1. 打开脚本，选择**菜单** {% icon "mdi:dots-vertical" %} > **添加字段**。
2. 在**字段**下，选择**添加字段**。
3. 为该字段输入**名称**。
   - **字段键**会根据名称自动填写。这是您在模板中使用的变量名。
4. 可选：打开**必填**。
5. 在**选择器**下，选择该字段要求的输入类型，例如数字或实体。
   - 可选：输入**默认**值，输入框打开时会显示该值。
6. 选择**保存**。

### 关于字段需要了解的事项

- **必填**和**默认**由编辑器使用。脚本运行时 Home Assistant 不会检查它们。
  - 如果 YAML 中的自动化在启动脚本时没有为某个字段提供值，则该变量未定义。
  - 要处理这种情况，请为模板提供一个回退值，例如 `{{ minutes | default(5) }}`。
- 未通过字段传递给脚本的值也可以作为变量使用。
- 脚本中的模板还可以使用 `this` 变量，它保存脚本实体的当前状态。

<a id="script-modes"></a>

## 关于脚本模式

模式控制当脚本仍在运行时再次被启动会发生什么。要更改它，请打开脚本，选择**菜单** {% icon "mdi:dots-vertical" %} > **更改模式**。

- **单一**（默认）
  - 不启动新的运行。发出警告。
- **重启**
  - 先停止上一次运行，然后启动新的运行。
- **排队**
  - 在所有之前的运行完成后启动新的运行。运行按启动顺序进行。
  - 使用**队列长度**设置可以同时运行或等待的运行数量。
- **并行**
  - 与之前的运行并行启动一个新的、独立的运行。
  - 使用**最大并行运行数**设置可以同时进行的运行数量。

![Diagram showing how the four script modes (single, restart, queued, parallel) behave when a script is invoked while already running](/home-assistant/images/integrations/script/script_modes.jpg)

自动化使用相同的模式。更多详情，请参阅[自动化模式](/home-assistant/docs/automation/modes/)。

## 从自动化或另一个脚本启动脚本

从自动化或另一个脚本启动脚本有两种方式。它们的区别在于自动化是否等待脚本完成，以及如何向脚本传递值。

- 您可以直接运行该脚本。
  - 在编辑器中，选择**添加动作**，并搜索脚本的名称。脚本的字段会显示为输入框。
  - 在 YAML 中，使用脚本作为动作，例如 `action: script.wake_up`。
  - 自动化会等待脚本完成，并且可以接收[响应](#returning-a-response)。
- 您可以使用[**打开脚本**](/home-assistant/actions/script.turn_on/)动作。
  - 它在后台启动脚本，自动化立即继续。
  - 它不返回响应。
  - 在 YAML 中，您使用 `variables` 向脚本传递值。

<a id="passing-variables-to-scripts"></a>

### 向脚本传递值

如果脚本有字段，或在其模板中使用变量，您需要在启动它时提供这些值。在编辑器中，在动作中填写脚本的字段。不会自动传递任何内容：脚本看不到启动它的自动化的变量或触发器数据。如果脚本需要它们，请将它们作为值传递。

关于如何在 YAML 中传递值，请参阅[在 YAML 中向脚本传递值](/home-assistant/integrations/script/#passing-values-to-a-script-in-yaml)。

<a id="waiting-for-a-script-to-complete"></a>

### 等待脚本完成

当您直接运行脚本时，启动它的自动化或脚本会等待它完成。如果脚本中的某个动作失败，启动它的自动化或脚本也会停止。若要无论如何都继续，请为失败的动作或运行脚本的步骤打开[**出错时继续**](/home-assistant/docs/automation/building-blocks/#continuing-on-error)。

在以下情况下，只有脚本停止，启动它的自动化或脚本会继续：

- 一个[**停止**](/home-assistant/building-blocks/stop/)构建模块，并开启了**因意外错误而停止**。
- 在**超时后继续**关闭的情况下等待超时。
- 在延迟、超时或重复的次数或项目列表中，模板无法渲染。

使用**打开脚本**时，启动它的自动化或脚本不会等待。脚本一启动它就继续。脚本中的错误不会影响自动化。

如果您用一个**打开脚本**动作启动多个脚本，它们会依次启动。它们按 Home Assistant 加载它们的顺序启动，而不是您列出的顺序。如果顺序很重要，请为每个脚本使用单独的**打开脚本**动作。

![Diagram showing the difference between calling a script directly and via script.turn_on, and how the calling script waits or continues](/home-assistant/images/integrations/script/script_wait.jpg)

要在脚本运行时执行其他步骤，同时稍后仍等待它，请使用**打开脚本**启动它，然后等待其实体再次变为关闭状态。这样，如果第二个脚本失败，第一个脚本也不会被停止。示例请参阅[在 YAML 中等待脚本完成](/home-assistant/integrations/script/#waiting-for-a-script-to-finish-in-yaml)。

### 返回响应

脚本可以向启动它的自动化或脚本返回数据。在脚本中，添加一个[**停止**](/home-assistant/building-blocks/stop/)构建模块，并在**用作响应的变量名称**中输入要返回的变量名。在自动化中，直接运行该脚本，并在**响应变量**中输入一个名称。然后自动化就可以在模板中使用这些数据。

脚本返回的变量必须包含键和值。示例请参阅[停止的示例](/home-assistant/building-blocks/stop/#examples)。
