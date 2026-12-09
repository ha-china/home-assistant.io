---
description: 用于监控文件系统内变更的集成。
ha_release: 0.67
ha_domain: folder_watcher
---

**Folder watcher**（文件夹监视器）{% term integration %} 集成添加了 [Watchdog](https://pythonhosted.org/watchdog/) 文件系统监控功能。

它会为以下受监控的事件类型创建事件实体（entity）：

- `closed`
- `created`
- `deleted`
- `modified`
- `moved`

所配置的文件夹必须添加到 [allowlist_external_dirs](/home-assistant/integrations/homeassistant/#allowlist_external_dirs)。请注意，默认情况下文件夹监控是递归的，也就是说子文件夹中的内容也会被监控。

{% include integrations/config_flow.md %}

## 模式

可以使用 [fnmatch](https://docs.python.org/3.6/library/fnmatch.html) 进行模式匹配，将文件系统监控限制为仅监控与所配置模式匹配的文件。
例如，要监控特定文件，比如 YAML 和文本文件，可以添加 `*.yaml` 和 `*.txt`。

## 自动化

事件实体包含的属性有：
- `event_type`：与过滤器的 `event_type` 匹配（`created`、`moved`、`modified`、`deleted`、`closed` 之一）
- `path`：文件的完整路径（例如 "/hello/world.txt"）
- `file`：文件名（例如 "world.txt"）
- `folder`：文件夹路径（例如 "/hello"）

当 `event_type` 为 `moved` 时，文件详情对应的是源文件，同时会包含目标文件的详情：
- `dest_path`：被移动文件的完整路径（例如 "/hello/world.txt"）
- `dest_file`：被移动文件的文件名（例如 "world.txt"）
- `dest_folder`：被移动文件的目标文件夹路径（例如 "/hello"）

可以使用模板基于文件系统事件数据触发自动化。以下自动化会在有新文件添加到该文件夹时，发送一条包含文件名和文件夹的通知：

```yaml
#Send notification for new image (including the image itself)
automation:
  alias: "New file alert"
  triggers:
    - trigger: state
      entity_id: event.created
  actions:
    - action: notify.notify
      data:
        title: New image captured!
        message: "Created {{ trigger.to_state.attributes.file }} in {{ trigger.to_state.attributes.folder }}"
        data:
          file: "{{ trigger.to_state.attributes.file }}"
```
