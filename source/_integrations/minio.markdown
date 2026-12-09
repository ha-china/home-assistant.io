---
description: 用于与 Minio 对象存储交互的集成。
ha_release: 0.98
ha_domain: minio
---

此{% term integration %}添加了与 [Minio](https://min.io) 的交互。
它还支持监听存储桶（bucket）通知：[参见文档](https://docs.min.io/docs/minio-client-complete-guide.html#watch)

要下载或上传文件，必须将文件夹添加到 [allowlist_external_dirs](/home-assistant/integrations/homeassistant/#allowlist_external_dirs)。

## 配置

要在您的安装中启用 Minio 集成，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中：

```yaml
minio:
  host: localhost
  port: 9000
  access_key: ACCESS_KEY
  secret_key: SECRET_KEY
  secure: false
```

{% configuration %}
host:
  description: Minio 服务器主机
  required: true
  type: string
port:
  description: Minio 服务器端口
  required: true
  type: integer
access_key:
  description: Minio 服务器访问密钥
  required: true
  type: string
secret_key:
  description: Minio 服务器私密密钥
  required: true
  type: string
secure:
  description: 是否使用 HTTP 或 HTTPS 连接
  required: true
  type: boolean
  default: false
listen:
  description: 用于监听事件的配置列表
  required: false
  default: []
  type: list
  keys:
    bucket:
      description: 要使用的存储桶
      required: true
      type: string
    prefix:
      description: 用于过滤文件事件的前缀
      required: false
      type: string
      default: ""
    suffix:
      description: 用于过滤文件事件的文件后缀
      required: false
      type: string
      default: ".*"
    events:
      description: 什么文件
      required: false
      type: string
      default: "s3:ObjectCreated:*"
{% endconfiguration %}

## 自动化

可以使用 `data_template` 在 Minio 服务器上创建新文件时触发自动化。

```yaml
#Automatically upload new local files
automation:
- alias: "Upload camera snapshot"
  triggers:
    - trigger: event
      event_type: folder_watcher
      event_data:
        event_type: created
  actions:
    - delay: "00:00:01"
    - action: minio.put
      data:
        file_path: "{{ trigger.event.data.path }}"
        bucket: "camera-image-object-detection"
        key: "input/{{ now().year }}/{{ (now().month | string).zfill(2) }}/{{ (now().day | string).zfill(2) }}/{{ trigger.event.data.file }}"
    - delay: "00:00:01"
    - action: shell_command.remove_file
      data:
        file: "{{ trigger.event.data.path }}"

- alias: "Download new Minio file"
  triggers:
    - trigger: event
      event_type: minio

  conditions: []
  actions:
    - action: minio.get
      data:
        bucket: "{{trigger.event.data.bucket}}"
        key: "{{trigger.event.data.key}}"
        file_path: "/tmp/{{ trigger.event.data.file_name }}"
```

{% include integrations/actions.md %}
