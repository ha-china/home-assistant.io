---
title: "YAML 语法"
description: "YAML 在 Home Assistant 中如何工作：缩进、列表，以及当您需要手动编辑 configuration.yaml 时需要了解的少量规则。"
related:
  - docs: /docs/configuration/
    title: configuration.yaml 文件
  - docs: /docs/configuration/secrets/
    title: 将私密数据存储在单独的文件中
  - docs: /docs/automation/yaml/
    title: Automation.yaml
  - docs: /docs/configuration/troubleshooting/
    title: 配置文件故障排除
  - docs: /docs/configuration/#validating-the-configuration
    title: 验证配置
  - url: https://contributors.home-assistant.io/writing/reference/yaml/
    title: 面向 Home Assistant 开发者的 YAML 风格指南
---

Home Assistant 中的大多数功能都可以直接在用户界面中设置，您无需接触任何 YAML 文件。少数功能和一些集成（integration）仍然需要在 [`configuration.yaml`](/home-assistant/docs/configuration/) 中添加条目，本页将介绍这些情况下您需要了解的一点 YAML 语法。

## YAML 风格指南

本页对 Home Assistant 中使用的 YAML 语法进行了简要介绍。如需更详细的说明和更多示例，请参阅[面向 Home Assistant 开发者的 YAML 风格指南](https://contributors.home-assistant.io/writing/reference/yaml/)。

## 第一个示例

以下 YAML 示例条目假设您想使用 [pushbullet 平台](/home-assistant/integrations/pushbullet)来设置 [notify 集成](/home-assistant/integrations/notify)。

```yaml
notify:
  platform: pushbullet
  api_key: "o.1234abcd"
  name: pushbullet
```

- **集成（integration）**为某些功能提供核心逻辑（例如 `notify` 提供发送通知的功能）。
- **平台（platform）**负责连接到特定的软件或硬件平台（例如 `pushbullet` 与 pushbullet.com 的服务配合工作）。

YAML 语法的基础是块集合（block collection）和包含键值对的映射（mapping）。集合中的每一项以 `-` 开头，而映射的格式为 `key: value`。这有点类似于哈希表，或者更具体地说，类似于 Python 中的字典（dictionary）。它们也可以嵌套。**请注意，如果您指定了重复的键，将使用该键的最后一个值**。

## YAML 中的缩进

在 YAML 中，缩进对于表示层级关系非常重要。缩进的行嵌套在比它高一级的行之内。在上面的示例中，`platform: pushbullet` 是 `notify` 集成的一个属性（嵌套在其中）。

如果您使用的编辑器不是等宽字体，要获得正确的缩进可能会有些棘手。不允许使用制表符（Tab）进行缩进。惯例是每一级缩进使用 2 个空格。

## 注释

`#` 之后的文本字符串是注释。系统会忽略它们。注释用通俗的语言解释某个代码块的作用，以便未来的您或其他查看该文件的人理解。

### 带注释和嵌套的示例

下一个示例展示了一个 [input_select](/home-assistant/integrations/input_select) 集成，它使用块集合来表示 options 的值。
其他属性（如 `name:`）则使用映射来指定。请注意，第二行只有 `threat:`，同一行上没有值。这里 `threat` 是该 input_select 的名称，它的值是嵌套在其下方的所有内容。

```yaml
input_select:
  threat:
    name: "Threat level"
    # A collection is used for options
    options:
      - 0
      - 1
      - 2
      - 3
    initial: 0
```

### 嵌套映射的示例

以下示例展示了在映射中嵌套一个映射集合。在 Home Assistant 中，这会创建两个传感器，它们都使用 MQTT 平台，但各自的 `state_topic`（MQTT 传感器使用的属性之一）具有不同的值。

```yaml
sensor:
  - platform: mqtt
    state_topic: "sensor/topic"
  - platform: mqtt
    state_topic: "sensor2/topic"
```

## 引入值

### 环境变量

在 {% term "Home Assistant Core" %} 安装中，您可以使用 `!env_var` 引入系统环境变量中的值。
请注意，这只适用于 {% term "Home Assistant Core" %} 安装，且仅在可以指定这些变量的场景下有效。
建议普通 Home Assistant 用户改用 `!include` 语句。

```yaml
example:
  password: !env_var PASSWORD
```

#### 默认值

如果未设置某个环境变量，您可以回退到一个默认值。

```yaml
example:
  password: !env_var PASSWORD default_password
```

### 引入整个文件

为了提高可读性，您可以使用 `!include` 语法将某些域从主配置文件中分离出来。

```yaml
light: !include lights.yaml
```

有关此功能的更多信息，请参阅[拆分配置](/home-assistant/docs/configuration/splitting_configuration/)。

## 常见问题

### found character '\t'

如果您看到以下消息：

```txt
found character '\t' that cannot start any token
```

这表示您误输入了制表符（Tab），而不是空格。

### 大小写

Home Assistant 区分大小写。状态值可以使用任意大小写，因此 `'on'` 与 `'On'` 或 `'ON'` 并不相同。而实体 ID 始终为小写，因此像 `binary_sensor.Front_Door` 这样的引用将无法匹配实际的实体 `binary_sensor.front_door`。

如果您不确定某个状态使用的大小写，请在 {% my tools_states title="**Settings** > **Tools** > **States**" %} 中查看 Home Assistant 报告的方式。

### 布尔值

YAML 将 `Y`、`true`、`Yes`、`ON` 都视为 `true`，将 `n`、`FALSE`、`No`、`off` 视为 `false`。这意味着，如果您想将某个实体的状态设置为 `on`，则*必须*将其加引号写为 `'on'`，否则它会被解释为将状态设置为 true。`off` 也同样如此。

不加引号可能会产生如下错误：

```txt
not a valid value for dictionary value @ data
```

## 验证 YAML 语法

面对这么多缩进和规则，很容易出错。检查 YAML 语法是否正确（验证）的最佳方式取决于您使用的编辑器，我们无法在此一一列举。

- 如果您直接在 Home Assistant 中编辑文件，请参阅以下章节：[验证配置](/home-assistant/docs/configuration/#validating-the-configuration)
