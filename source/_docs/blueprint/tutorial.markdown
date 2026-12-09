---
title: "创建自动化蓝图"
description: "关于创建自动化蓝图的教程。"
related:
  - docs: /docs/configuration/
    title: "编辑配置文件"
  - docs: /docs/configuration/yaml/
  - docs: /docs/automation/yaml/
    title: "自动化中使用的 YAML"
  - docs: /docs/script/
    title: 脚本
  - docs: /docs/blueprint/selectors/
    title: 蓝图选择器
  - docs: /docs/blueprint/schema/
    title: 蓝图模式
  - docs: /docs/blueprint/
    title: 关于蓝图
  - docs: /docs/automation/using_blueprints/
    title: 使用自动化蓝图
---

{% tip %}
虽然本教程只展示了如何创建自动化蓝图，但{% term scripts %}也以同样的方式支持蓝图。
{% endtip %}

## 创建自动化蓝图

在本教程中，我们将创建一个根据运动传感器来控制灯光的自动化蓝图。我们将通过获取一个现有的自动化并将其转换为蓝图来实现。

### 前提条件

- 本教程假设您已了解以下主题：
  - [编辑配置文件](/home-assistant/docs/configuration/)
  - [YAML](/home-assistant/docs/configuration/yaml/)，特别是[自动化中使用的 YAML](/home-assistant/docs/automation/yaml/)
  - [脚本](/home-assistant/docs/script/)

### 创建自动化

要创建蓝图，我们首先需要有一个可正常工作的自动化。
在本教程中，我们使用一个简单的自动化。转换复杂自动化的过程并无不同。

我们将在本教程中使用的自动化根据运动传感器来控制灯光：


```yaml
triggers:
  - trigger: state
    entity_id: binary_sensor.motion_kitchen

actions:
  - action: >
      {% if trigger.to_state.state == "on" %}
        light.turn_on
      {% else %}
        light.turn_off
      {% endif %}
    target:
      entity_id: light.kitchen
```


可与 `trigger` 对象一起使用的选项列在[自动化触发器变量](/home-assistant/docs/automation/trigger-data/#trigger-properties)下。
在本示例中，使用了[状态改变触发器](/home-assistant/docs/automation/trigger-data/#state-triggers)。
`turn_on` 和 `turn_off` 是 [`homeassistant` 动作](/home-assistant/integrations/homeassistant/#list-of-actions)。它们不绑定到特定的域。您可以在灯光、开关和其他域上使用它们。

### 创建蓝图文件

自动化蓝图是 YAML 文件（扩展名为 `.yaml`），存放在 `<config>/blueprints/automation/` 文件夹中。您可以在此文件夹中创建任意数量的子目录。

要开始制作我们的蓝图，我们将复制上面的自动化 YAML，并以 `motion_light_tutorial.yaml` 的名称保存到该目录中。

#### 添加基本蓝图元数据

Home Assistant 需要了解这个蓝图。这是通过添加一个 `blueprint:` 部分来实现的。它应包含该蓝图所属集成的 `domain`（`automation`）以及 `name`，即您的蓝图名称。您还可以选择为蓝图添加 `description`。

将以下内容添加到文件顶部：

```yaml
blueprint:
  name: Motion Light Tutorial
  description: Turn a light on based on detected motion
  domain: automation
```

#### 将可配置部分定义为输入

现在我们必须决定要让哪些步骤可配置。我们希望它尽可能可复用，同时不失去其根据运动传感器打开灯光的原始意图。

蓝图中的可配置部分称为[输入](/home-assistant/docs/blueprint/schema/#blueprint-inputs)。为了让运动传感器实体可配置，我们将实体 ID 替换为自定义 YAML 标签 `!input`。此 YAML 标签必须与输入的名称结合使用：

```yaml
triggers:
  - trigger: state
    entity_id: !input motion_sensor
```

对于灯光，我们可以提供更多的灵活性。我们希望允许用户将任何设备或区域定义为目标。动作中的 `target` 属性可以包含对区域、设备和/或实体的引用，所以我们将使用它。

输入不仅限于字符串。它们也可以包含复杂对象。因此在本例中，我们将整个 `target` 标记为输入：


```yaml
actions:
  - action: >
      {% if trigger.to_state.state == "on" %}
        light.turn_on
      {% else %}
        light.turn_off
      {% endif %}
    target: !input target_light
```


#### 将输入添加到元数据中

所有标记为输入的部分都需要添加到元数据中。最基本的要求是将它们在自动化中使用的名称添加进去：

```yaml
blueprint:
  name: Motion Light Tutorial
  description: Turn a light on based on detected motion
  domain: automation
  input:
    motion_sensor:
    target_light:
```

有关蓝图输入的更多信息，请参阅[蓝图模式](/home-assistant/docs/blueprint/schema/#input)的文档。

## 通过 `configuration.yaml` 使用您的蓝图

添加了最基本的元数据后，您的蓝图就可以使用了。

打开您的 {% term "`configuration.yaml`" %} 并添加以下内容：

```yaml
automation tutorial:
  use_blueprint:
    path: motion_light_tutorial.yaml
    input:
      motion_sensor: binary_sensor.kitchen
      target_light:
        entity_id: light.kitchen
```

重新加载自动化，您的新自动化应该就会出现。因为我们配置的值与原始自动化完全相同，所以它们的工作方式应该完全一样。

## 改进输入

如果能够轻松看出每个字段的用途，蓝图就会更易于使用。

### 为输入添加用户友好的名称

我们可以通过为输入添加名称和描述来改善这种体验：

```yaml
blueprint:
  name: Motion Light Tutorial
  description: Turn a light on based on detected motion
  domain: automation
  input:
    motion_sensor:
      name: Motion Sensor
      description: This sensor will be synchronized with the light.
    target_light:
      name: Lights
      description: The lights to keep in sync.
```

### 描述输入

我们的蓝图目前没有描述输入应包含的内容。没有这些信息，Home Assistant 将为用户提供一个空文本框。

为了让 Home Assistant 能够提供更多帮助，我们将使用[选择器](/home-assistant/docs/blueprint/selectors/)。选择器描述一种类型，可用于帮助用户选择匹配的值。

运动传感器实体的选择器应描述我们想要来自二进制传感器域且设备类别为 `motion` 的实体。

目标灯光的选择器应描述我们想要以灯光实体为目标。

```yaml
blueprint:
  name: Motion Light Tutorial
  domain: automation
  input:
    motion_sensor:
      name: Motion Sensor
      description: This sensor will be synchronized with the light.
      selector:
        entity:
          filter:
            - domain: binary_sensor
              device_class: motion
    target_light:
      name: Lights
      description: The lights to keep in sync.
      selector:
        target:
          entity:
            - domain: light
```

通过将我们的蓝图限制为仅适用于灯光和运动传感器，我们获得了一些好处：用户界面将能够把建议值限制为灯光和运动传感器，而不是所有设备。它还允许用户选择一个区域来控制其中的灯光。

## 最终的蓝图

在添加所有步骤之后，我们的蓝图将如下所示：


```yaml
blueprint:
  name: Motion Light Tutorial
  description: Turn a light on based on detected motion
  domain: automation
  input:
    motion_sensor:
      name: Motion Sensor
      description: This sensor will be synchronized with the light.
      selector:
        entity:
          filter:
            - domain: binary_sensor
              device_class: motion
    target_light:
      name: Lights
      description: The lights to keep in sync.
      selector:
        target:
          entity:
            - domain: light

triggers:
  - trigger: state
    entity_id: !input motion_sensor

actions:
  - action: >
      {% if trigger.to_state.state == "on" %}
        light.turn_on
      {% else %}
        light.turn_off
      {% endif %}
    target: !input target_light
```


## 通过用户界面使用蓝图

1. 要通过用户界面配置您的蓝图，请前往 {% my blueprints title="**设置** > **自动化与场景** > **蓝图**" %}。
2. 找到 **Motion Light Tutorial** 蓝图并选择 **创建自动化**。

{% important %}
在对蓝图进行更改后，不要忘记重新加载自动化，以便用户界面和自动化集成获取最新的蓝图更改。
{% endimportant %}

![蓝图用户界面的截图](/home-assistant/images/blueprints/tutorial-ui.png)

## 视频教程

本视频教程讲解了如何创建一个在光照值低于某个阈值时根据运动切换灯光的蓝图。

<lite-youtube videoid="ZxxxZ9Vci3I" videotitle="Blueprints in Home Assistant - Tutorial" posterquality="maxresdefault"></lite-youtube>

## 分享这份成果

最后一步是与其他人分享这个蓝图。在本教程中，我们将在 GitHub Gists 上分享它。

### 非正式分享

在本教程中，我们将在 GitHub Gists 上分享它。如果您不想将蓝图发布给更多受众，这是一个不错的选择。

1. 前往 [GitHub Gists](https://gist.github.com/)
   - **Gist 描述**：blueprint tutorial
   - **文件名（包括扩展名）**：`motion_light_tutorial.yaml`
   - **内容**为蓝图文件的内容。
2. 选择 **Create Gist**。
3. 要与其他人分享您的蓝图，请复制您新 Gist 的 URL。他们可以前往 {% my blueprint_import title="**设置** > **自动化与场景** > **蓝图**" %} 并选择 **导入蓝图** 来导入它。
4. 庆祝吧！为您喝彩。您创建了第一个蓝图，并帮助了社区中的某个人。

### 在 Blueprint Exchange 上分享

如果您遵循[发布规则和格式](/home-assistant/get-blueprints)，您可以在 Home Assistant Blueprint Exchange 论坛上分享您的蓝图。此选项面向整个 Home Assistant 社区开放，但仅建议用于您的原创蓝图。请不要将本教程发布到 Blueprint Exchange，而是记住这是一个发布您真正蓝图的选项。
