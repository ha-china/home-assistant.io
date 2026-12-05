---
title: "获取原始位置"
action: ecovacs.raw_get_positions
domain: ecovacs
response: required
description: "检索包含充电座和吸尘器位置的原始响应。"
---

使用此操作可检索 Ecovacs 吸尘器及其充电座的原始位置响应。

{% include actions/ui_header.md %}

要从自动化或脚本中获取原始位置：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们在其他对象调用它们时运行。
4. 在 **然后执行** 部分中，选择 **添加动作**。
5. 选择你想要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择 Ecovacs 吸尘器。
6. 从该目标显示的动作中，在 **Ecovacs** 下，选择 **获取原始位置**。
7. 选择 **保存**。

### 界面中的选项

此操作在界面中没有其他选项。

{% include actions/yaml_header.md %}

在 YAML 中，将此操作称为 `ecovacs.raw_get_positions`。将结果存储在响应变量中，以便在后续步骤中使用：

{% example %}
action: |
  action: ecovacs.raw_get_positions
  target:
    entity_id: vacuum.deebot_n8_plus
  response_variable: ecovacs_positions
{% endexample %}

这会检索 `vacuum.deebot_n8_plus` 的原始位置响应。

### YAML 中的选项

此操作除了目标之外没有其他 YAML 选项。你可以选择设置 `response_variable` 来存储响应。

{% include actions/targets.md domain="vacuum" %}

## 响应数据

{% include actions/response.md %}

该操作返回一个包含吸尘器和充电座位置的原始响应。确切的响应结构取决于吸尘器型号和固件。

响应在 `resp -> body -> data` 下包含坐标，如下所示：

```yaml
vacuum.deebot_n8_plus:
  ret: ok
  resp:
    header:
      pri: 1
      tzm: 480
      ts: "1717748487712"
      ver: 0.0.1
      fwVer: 1.2.0
      hwVer: 0.1.1
    body:
      code: 0
      msg: ok
      data:
        deebotPos:
          x: 1
          y: 5
          a: 85
          invalid: 0
        chargePos:
          - x: 5
            y: 9
            a: 85
            t: 1
            invalid: 0
        mid: "200465850"
  id: 5o81
  payloadType: j
```

## 注意事项

此操作主要在需要原始位置数据进行故障排除或自定义处理时有用。

{% include actions/stuck.md %}

{% include actions/related.md %}
