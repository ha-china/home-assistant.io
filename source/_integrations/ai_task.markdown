---
description: 有关如何在 Home Assistant 中设置 AI 任务实体的说明。
ha_release: '2025.7'
ha_domain: ai_task
---

**AI 任务**{% term integration %}集成让您的自动化、脚本和 Home Assistant 界面能够使用 AI 完成单个任务。例如，描述摄像头看到的画面、生成图像，或判断门口是否有快递员。

{% include integrations/building_block_integration.md %}

AI 任务{% term entities %}实体来自 AI 集成。例如，OpenAI、Google Gemini 和 Ollama 会添加它们。有关 AI 集成的完整列表，请参阅 [AI 集成](/home-assistant/integrations/category/ai_voice/ai_models/)。

## 使用 AI 任务的方式

您可以通过以下方式使用 AI 任务：

- 在自动化和脚本中，使用 AI 任务动作。通过它们，您可以生成文本或结构化数据、生成图像以及评估问题。有关所有动作，请参阅[动作列表](#list-of-actions)。
- 在 Home Assistant 界面中，使用**建议**按钮。例如，当您保存自动化时，它会建议一个名称、描述、类别和标签。只有在您设置了 AI 集成后，该按钮才会出现。有关详细信息，请参阅[获取 AI 建议](#getting-ai-suggestions)。

并非每个 AI 任务都支持所有动作。例如，某些 AI 任务可以生成数据，但不能生成图像。

## AI 任务、AI 工具和对话代理

AI 任务和{% term "AI tools" %}的工作方向相反：

- 使用 AI 工具时，{% term "conversation agent" %}对话代理或{% term "AI app" %}会使用 Home Assistant。在对话过程中，它会决定调用哪些 AI 工具。例如，它调用一个 AI 工具来关闭灯。
- 使用 AI 任务时，Home Assistant 会使用 AI 集成的 AI 模型。您的自动化、脚本或**建议**按钮向 AI 任务发送单个任务，并获取结果。例如，当有人按门铃时，您的自动化会询问 AI 任务摄像头画面中是否显示快递员。没有对话，AI 任务也不会使用 AI 工具。

因此，AI 任务无法控制您的设备。要使用 AI 控制设备，请使用启用了**设备控制** AI 工具集的对话代理。有关详细信息，请参阅 [AI 工具集](/home-assistant/integrations/llm/#sets-of-ai-tools)。

## 选择首选 AI 任务实体

当动作未指定 AI 任务实体时，Home Assistant 会使用首选实体。**建议**按钮也会使用首选 AI 任务实体来生成数据。您可以为每种任务类型选择不同的实体。例如，用一个快速模型生成文本，用另一个能够生成图像的模型。

前提条件：

- Home Assistant 中的管理员账户。
- 一个会添加 AI 任务的 AI 集成。例如，[OpenAI](/home-assistant/integrations/openai_conversation/)。

要选择首选 AI 任务实体：

1. 前往 {% my config_ai title="**Settings** > **System** > **AI**" %}。
2. 在 **AI 建议**卡片上，在**数据生成任务**下，选择一个 AI 任务实体。
   - 该列表仅显示能够生成数据的 AI 任务。
3. 可选：在**图像生成任务**下，选择一个能够生成图像的 AI 任务实体。
4. 可选：在**决策**下，选择一个能够评估问题的 AI 任务实体。
5. 选择**保存**。
   - 结果：当您没有自行选择时，动作和**建议**按钮将使用这些 AI 任务实体。

## 获取 AI 建议

当您保存自动化、脚本或场景时，AI 可以建议如何描述它。例如，它会根据自动化的触发器和动作，为您的自动化建议一个名称和描述。您可以在保存之前修改每项建议。

**建议**按钮默认不存在。只有在您设置了会添加 AI 任务的 AI 集成，并选择其某个 AI 任务用于建议后，它才会出现。

{% important %}
**与 AI 提供商共享私人信息的风险**

为了生成建议，AI 任务会向其 AI 提供商发送信息。对于自动化、脚本或场景，这包括其配置以及您其他自动化、脚本或场景的名称，及其类别和标签。对于区域，它包括您其他区域的名称，及其楼层和标签。这些信息可能是私密的。例如，一个自动化可能包含您家中居住者的姓名，或他们通常离家和回家的时间。它还可能显示您家的安全状况。例如，它可能显示当所有人都离开时您的警报器会开启。

为避免这种情况：

- 仅在您需要建议时才选择**建议**。在您选择之前不会发送任何内容。
- 要将这些信息保留在您的网络内，请使用本地 AI 集成的 AI 任务，例如 [Ollama](/home-assistant/integrations/ollama/)。这需要一台性能强大的计算机。
{% endimportant %}

前提条件：

- Home Assistant 中的管理员账户。

要获取 AI 建议：

1. 如果尚未设置，请设置一个会添加 AI 任务的 AI 集成。例如，设置 [OpenAI](/home-assistant/integrations/openai_conversation/)。
   - 您不需要对话代理或 AI 应用。
   - 某些 AI 集成在设置时不会添加 AI 任务。例如，在 [Ollama](/home-assistant/integrations/ollama/#configuration-options) 中，您需要通过**添加 AI 任务**来添加。
2. 为数据生成选择一个首选 AI 任务实体。有关步骤，请参阅[选择首选 AI 任务实体](#choosing-the-preferred-ai-task-entities)。
   - 否则，**建议**按钮不会出现。
3. 打开您想要获取建议的对象的对话框：
   - 对于自动化、脚本或场景：前往 {% my automations title="**Settings** > **Automations & scenes**" %}，并打开它。在右上角，选择**菜单** {% icon "mdi:dots-vertical" %} > **重命名**。对于新建的对象，首次保存时会打开该对话框。
   - 对于区域：前往 {% my areas title="**Settings** > **Areas, labels & zones**" %}，并打开该区域。选择**区域设置** {% icon "mdi:pencil" %}。对于新区域，选择**创建区域**。
4. 在对话框中，选择**建议** {% icon "mdi:star-four-points" %}。
   - 结果：AI 会用其建议填充各个字段。
   - 对于自动化、脚本或场景，它会建议一个名称、描述、类别和标签。
   - 对于区域，它会建议标签和楼层。如果名称为空，它还会建议一个名称。
   - AI 只会建议您已经创建的类别、标签和楼层。
5. 检查建议，并根据需要进行修改。
6. 要保存，请根据对话框选择**重命名**、**保存**或**创建**。

## AI 任务状态

AI 任务{% term entity %}的{% term state %}是一个时间戳，显示 AI 任务上次使用的日期和时间。Home Assistant 以 UTC 格式存储该时间戳，例如 `2026-01-01T12:00:00.123456+00:00`。Home Assistant 界面会以您本地的日期和时间格式显示它。

此外，该实体还可能具有以下状态。每一项显示界面标签，后跟存储的状态：

- **不可用**（`unavailable`）：实体当前不可用。
- **未知**（`unknown`）：状态尚不清楚。

{% include integrations/actions.md %}

## 示例

### 自动化：在前门感谢快递员

当有人按门铃时，使用[评估](/home-assistant/actions/ai_task.evaluate/)检查摄像头快照中是否有快递员。如果估计概率至少为 90%，则使用[播报](/home-assistant/actions/tts.speak/)通过门铃扬声器播放感谢信息。

前提条件：

- 一个带摄像头的门铃，以及一个支持[门铃响起](/home-assistant/triggers/doorbell.rang/)触发器的门铃事件实体。
- 一个作为媒体播放器公开、支持文本转语音播放的门铃扬声器，例如受支持的 [UniFi Protect](/home-assistant/integrations/unifiprotect/) 门铃。并非每个门铃都支持此功能。
- 一个已配置的[文本转语音](/home-assistant/integrations/tts/)实体，以及一个支持图像附件的首选 AI 任务评估实体。

在自动化编辑器中，使用以下序列：

1. 添加一个**门铃响起**触发器，并选择您的前门门铃。
2. 添加一个**评估**动作，包含一个名为 `delivery_driver` 的问题：“前门的人是正在投递包裹的快递员吗？”使用 `noul` 问题类型，附加前门摄像头，并将响应存储在 `delivery` 中。
3. 添加一个**如果-则**动作，使用模板条件检查 `delivery.answers.delivery_driver.noul` 是否至少为 `0.9`。
4. 在**则**分支中，添加**播报**，选择您的文本转语音实体和门铃媒体播放器，并输入“感谢您投递包裹！”。

下面的示例包含问题格式和条件。请将事件、摄像头、媒体播放器和文本转语音实体 ID 替换为您自己的。它使用您的首选评估实体；您也可以在**评估**动作的数据中设置 `entity_id`。

{% details "YAML example for thanking a delivery driver" %}

将此内容粘贴到新自动化的 YAML 编辑器中：

{% example %}
automation: |
  alias: "Thank a delivery driver at the front door"
  triggers:
    - trigger: doorbell.rang
      target:
        entity_id: event.front_door_doorbell
  actions:
    - action: ai_task.evaluate
      data:
        task_name: "Check for a delivery driver"
        questions:
          delivery_driver:
            type: noul
            instructions: >
              Is the person at the front door a delivery driver delivering
              a package? Use visible evidence, such as a package being
              carried or placed by the door.
        attachments:
          - media_content_id: media-source://camera/camera.front_door
            media_content_type: image/jpeg
      response_variable: delivery
    - if: "{{ delivery.answers.delivery_driver.noul >= 0.9 }}"
      then:
        - action: tts.speak
          target:
            entity_id: tts.home_assistant_cloud
          data:
            media_player_entity_id: media_player.front_door_doorbell
            message: "Thank you for delivering the package!"
{% endexample %}

{% enddetails %}

`noul` 值是模型的估计概率，并非保证。请根据您的摄像头视角调整 `0.9` 阈值。低于该阈值时，自动化不会播放信息。

### 模板传感器：统计鸡舍中的鸡的数量

此模板传感器使用[生成数据](/home-assistant/actions/ai_task.generate_data/)来统计鸡舍摄像头快照中鸡的数量。它在 Home Assistant 启动时以及每 5 分钟更新一次。它使用您的首选 AI 任务实体来生成数据。

您可以将相同的方法用于其他计数。例如，统计停车场的空余车位或房间内的人数。

将此内容添加到您的 {% term "`configuration.yaml`" %} 文件中。请将摄像头实体 ID 替换为您自己的。

```yaml
template:
  - triggers:
      - trigger: homeassistant
        event: start
      - trigger: time_pattern
        # Update every 5 minutes
        minutes: "/5"
    actions:
      - action: ai_task.generate_data
        data:
          task_name: "{{ this.entity_id }}"
          instructions: >
            This is the inside of my chicken coop.
            How many chickens are inside the coop?
          structure:
            chickens:
              selector:
                number:
          attachments:
            media_content_id: media-source://camera/camera.chicken_coop
            media_content_type: image/jpeg
        response_variable: result
    sensor:
      - name: "Chickens"
        state: "{{ result.data.chickens }}"
        state_class: measurement
```

### 脚本：创建天气和室内舒适度报告

此脚本使用[生成数据](/home-assistant/actions/ai_task.generate_data/)并带有结构。AI 任务返回两个独立的字段：一段有趣的天气描述和对室内舒适度的评估。然后，脚本在通知中显示这两个字段。

将此内容粘贴到新脚本的 YAML 编辑器中。请将天气和传感器实体 ID 替换为您自己的。

{% example %}
script: |
  alias: "Weather and comfort report"
  sequence:
    - action: ai_task.generate_data
      data:
        task_name: "Weather comfort report"
        instructions: |
          Based on the current conditions:
          - Outdoor temperature:
            {{ states('sensor.outdoor_temperature', with_unit=True) }}
          - Weather condition: {{ states('weather.home') }}
          - Indoor temperature:
            {{ states('sensor.living_room_temperature', with_unit=True) }}
          - Indoor humidity:
            {{ states('sensor.living_room_humidity', with_unit=True) }}

          Generate a funny weather description and assess the indoor
          comfort level.
        structure:
          weather_description:
            description: "A funny description of the weather outside"
            required: true
            selector:
              text:
          indoor_comfort:
            description: "How comfortable it is inside compared to outside"
            required: true
            selector:
              text:
      response_variable: comfort_report
    - action: notify.persistent_notification
      data:
        title: "Home climate report"
        message: |
          **Weather outside:**
          {{ comfort_report.data.weather_description }}

          **Indoor comfort:**
          {{ comfort_report.data.indoor_comfort }}
{% endexample %}

### 自动化：车库门未关时通知

当车库门已打开 10 分钟时，此自动化使用[生成数据](/home-assistant/actions/ai_task.generate_data/)撰写一条有趣的提醒。在没有结构的情况下，AI 任务返回纯文本。然后，自动化在通知中显示该文本。

将此内容粘贴到新自动化的 YAML 编辑器中。请将卷帘（cover）实体 ID 替换为您自己的。

{% example %}
automation: |
  alias: "Garage door notification"
  triggers:
    - trigger: state
      entity_id: cover.garage_door
      to: "open"
      for:
        minutes: 10
  actions:
    - action: ai_task.generate_data
      data:
        task_name: "Garage door left open comment"
        instructions: >
          Generate a funny notification that the garage door was left
          open.
      response_variable: generated_text
    - action: notify.persistent_notification
      data:
        message: "{{ generated_text.data }}"
{% endexample %}

### 模板图像：以图片形式显示当前天气

当天气变化时以及每小时，此自动化使用[生成图像](/home-assistant/actions/ai_task.generate_image/)创建一张显示纽约当前天气的图片。然后，它会触发一个带有图像 URL 的事件。一个模板图像实体响应该事件并显示新图片。此示例使用您的首选 AI 任务实体来生成图像。

将此内容添加到您的 {% term "`configuration.yaml`" %} 文件中。请将天气实体 ID 替换为您自己的。该动作返回的图像 URL 是一个路径，不包含您的 Home Assistant 地址。模板图像会在其前面添加 `http://localhost:8123`。如果您的 Home Assistant 使用不同的本地地址，请替换该部分。

图像 URL 仅在一小时内有效。这就是为什么即使天气保持不变，自动化也会每小时创建一张新图片。每张新图片都是对您的 AI 提供商的一次请求，可能会产生费用。

```yaml
automation:
  - alias: "Update the weather image"
    triggers:
      - trigger: state
        entity_id: weather.home
      # The image URL expires after one hour
      - trigger: time_pattern
        hours: "/1"
    actions:
      - alias: "Generate an image with AI Task"
        action: ai_task.generate_image
        response_variable: generated_image
        data:
          task_name: "Weather visualization"
          instructions: >
            New York when the weather is {{ states('weather.home') }}
      - alias: "Send out a manual event to update the image entity"
        event: new_weather_image
        event_data:
          url: "{{ generated_image.url }}"

template:
  - triggers:
      - alias: "Update image when a new weather image is generated"
        trigger: event
        event_type: new_weather_image
    image:
      - name: "AI generated image of New York"
        url: "http://localhost:8123{{ trigger.event.data.url }}"
```

## 故障排除

{% details "The Suggest button doesn't appear" %}

### 症状：没有建议按钮

在保存或重命名自动化、脚本或场景的对话框中，缺少**建议** {% icon "mdi:star-four-points" %} 按钮。或者在创建或编辑区域的对话框中缺少该按钮。

#### 描述

**建议**按钮默认不存在。只有当您拥有一个会添加 AI 任务的 AI 集成，并且其某个 AI 任务被选为用于数据生成的首选 AI 任务实体时，它才会出现。

#### 解决方法

1. 如果您还没有 AI 集成，请设置一个会添加 AI 任务的集成。例如，设置 [OpenAI](/home-assistant/integrations/openai_conversation/)。有关完整列表，请参阅 [AI 集成](/home-assistant/integrations/category/ai_voice/ai_models/)。
2. 检查您的 AI 集成是否具有 AI 任务。前往 {% my integrations title="**Settings** > **Devices & services**" %}，并选择您的 AI 集成。
   - 某些 AI 集成在设置时不会添加 AI 任务。例如，在 [Ollama](/home-assistant/integrations/ollama/#configuration-options) 中，您需要通过**添加 AI 任务**来添加。
3. 前往 {% my config_ai title="**Settings** > **System** > **AI**" %}。在 **AI 建议**卡片上，检查**数据生成任务**下是否选择了一个 AI 任务实体。
   - 如果未选择任何实体，请选择一个，然后选择**保存**。有关详细信息，请参阅[选择首选 AI 任务实体](#choosing-the-preferred-ai-task-entities)。
4. 关闭对话框，然后重新打开。
   - 结果：**建议**按钮出现在对话框的右上角。

{% enddetails %}
