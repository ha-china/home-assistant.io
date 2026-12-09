---
description: 在 Home Assistant 中设置 Python 脚本的说明。
ha_release: 0.47
ha_domain: python_script
---

此 {% term integration %} 允许您编写在 Home Assistant 中作为动作（action）公开的 Python 脚本。在 `<config>/python_scripts/` 文件夹中创建的每个 Python 文件都将作为一个动作公开。内容不会被缓存，因此您可以轻松开发：编辑文件、保存更改、执行动作。脚本在沙箱环境中运行。沙箱中提供以下变量：

| 名称       | 描述                                                                                                                                |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `hass`     | Home Assistant 对象。仅允许执行动作、设置/移除状态和触发事件。[API 参考][hass-api]         |
| `data`     | 传递给 Python 脚本动作的数据。                                                                                               |
| `logger`   | 用于记录消息的日志记录器：`logger.info()`、`logger.warning()`、`logger.error()`。[API 参考][logger-api]                   |
| `time`     | 受限访问的 stdlib `time`。                                                                                             |
| `datetime` | 受限访问的 stdlib `datetime`。                                                                                         |
| `dt_util`  | ` homeassistant.util.dt` 模块。                                                                                                       |
| `output`   | 一个空字典。添加条目以返回数据，作为 [`response_variable`](/home-assistant/docs/automation/action/#action-response-data)。 |

其他导入如 `min`、`max` 可作为内置函数使用。有关脚本内可用对象的最新信息，请参阅 [python_script](https://github.com/home-assistant/core/blob/dev/homeassistant/components/python_script/__init__.py) 源代码。
  

[hass-api]: https://contributors.home-assistant.io/core/internals/hass/
[logger-api]: https://docs.python.org/3.7/library/logging.html#logger-objects

{% note %}
 - 此集成无法使用 Python 导入。如果您想编写更高级的脚本，可以查看 [AppDaemon](https://appdaemon.readthedocs.io/en/latest/) 或 [pyscript](https://github.com/custom-components/pyscript)
 - 无法将您的脚本作为按钮添加到仪表盘上。一种解决方法是创建一个[辅助按钮](/home-assistant/integrations/input_button/)，并创建一个自动化，在按钮状态改变时运行您的脚本。
{% endnote %}

## 编写您的第一个脚本、读取输入并记录活动

这是一个简化的示例，不执行任何实际工作。
它是作为第一步创建的，用于帮助您了解：

- 演示如何设置脚本
- 如何处理输入数据
- 如何记录脚本活动
- 如何排查故障/手动调用脚本。

首先启用 Python 脚本（Python Scripts）集成并创建第一个脚本。

- 在 {% term "`configuration.yaml`" %} 中添加：`python_script:`
- 创建文件夹 `<config>/python_scripts`
- 在该文件夹中创建文件 `<config>/python_scripts/hello_world.py`，并赋予其以下内容：

```python
# `data` is available as builtin and is a dictionary with the input data.
name = data.get("name", "world")
# `logger` and `time` are available as builtin without the need of explicit import.
logger.info("Hello {} at {}".format(name, time.time()))
```

- 启动 Home Assistant 以重新加载脚本配置。
- 从 {% my tools_actions %} 中使用 YAML 模式调用您的新 {% my tools_perform_action service="python_script.hello_world" %} 动作（带参数）。

```yaml
action: python_script.hello_world
data:
  name: "Input-Text"
```

{% tip %}

运行此脚本在屏幕上不会显示任何输出，但它会以 `info` 级别记录日志。您必须至少为 `info` 级别启用 [Logger](/home-assistant/integrations/logger/)。

您的 {% term "`configuration.yaml`" %} 应包含类似以下内容。

```yaml
logger:
  default: info
```
  
{% endtip %}

## 触发事件

以下示例展示了如何通过 `hass.bus` 触发自定义事件。

此示例使用上一个示例中的 `hello_world.py`。
编辑该文件，将下面列出的代码添加到文件末尾。
无需重新加载配置或重启 Home Assistant。

```python
hass.bus.fire("hello_world_event", {"wow": "from a Python script!"})
```

此脚本不会输出任何内容。但是，您可以在 **Tools** 中查看正在触发的事件。

在单独的浏览器窗口或标签页中，前往 {% my tools_events title="**Settings** > **Tools** > **Events**" %}。在 **Listen to events** 下输入 `hello_world_event`，然后选择 **Start listening**。您应该会看到类似以下内容：

```yaml
event_type: hello_world_event
data:
  wow: from a Python script!
origin: LOCAL
time_fired: "2022-09-19T16:15:39.613378+00:00"
context:
  id: 01GDB8H9JXJ1N23Q62SHX6PTBK
  parent_id: null
  user_id: null
```

## 调用服务

以下示例展示了如何从 `python_script` 调用服务。此脚本接受两个参数：`entity_id`（必需）、`rgb_color`（可选），并通过将亮度值设置为 `255` 来调用 `light.turn_on` 服务。

```python
# turn_on_light.py
entity_id = data.get("entity_id")
rgb_color = data.get("rgb_color", [255, 255, 255])
if entity_id is not None:
    service_data = {"entity_id": entity_id, "rgb_color": rgb_color, "brightness": 255}
    hass.services.call("light", "turn_on", service_data, False)
```

可以使用以下 YAML 作为输入来调用上述 `python_script`。

```yaml
- action: python_script.turn_on_light
  target:
    entity_id: light.bedroom
  data:
    rgb_color: [255, 0, 0]
```

服务也可以返回数据。通过将 `hass.services.call` 函数的 `blocking` 和 `return_response` 参数设置为 `True`，可以在您的 Python 脚本中获取这些数据。以下示例获取天气预报并将其赋值给 `current_forecast` 变量：

```python
# get_forecast.py
service_data = {"type": "daily", "entity_id": ["weather.YOUR_HOME", "weather.YOUR_SCHOOL"]}
current_forecast = hass.services.call("weather", "get_forecasts", service_data, blocking=True, return_response=True)
```

## 返回数据

Python 脚本本身也可以返回数据。只需在您的 `python_script` 中向 `output` 变量添加条目，整个字典就会被返回。这些数据可以在自动化中使用，通过 [`response_variable`](/home-assistant/docs/automation/action/#action-response-data) 根据命令结果执行操作。

```python
# hello_world.py
output["hello"] = f"hello {data.get('name', 'world')}"
```

可以使用以下 YAML 调用上述 `python_script`，并将结果返回给后续步骤。

```yaml
- action: python_script.hello_world
  response_variable: python_script_output
- action: notify.send_message
  target:
    entity_id: notify.my_device
  data:
    message: "{{ python_script_output['hello'] }}"
```

## 为您的 Python 脚本编写文档

您可以为 Python 脚本添加名称和描述，它们将显示在前端中。为此，只需在您的 `<config>/python_scripts` 文件夹中创建一个 `services.yaml` 文件。以上面的 Python 脚本为例，`services.yaml` 文件应如下所示：

```yaml
# services.yaml
turn_on_light:
  name: Turn on light
  description: Turn on a specific light and set its color.
  fields:
    entity_id:
      description: The light that will be turned on.
      example: light.bedroom
    rgb_color:
      description: The color to which the light will be set.
      example: [255, 0, 0]
```

更多示例，请访问我们论坛的[脚本版块](https://community.home-assistant.io/c/26)。

{% include integrations/actions.md %}
