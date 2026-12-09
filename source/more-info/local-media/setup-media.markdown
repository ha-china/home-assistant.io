---
title: "设置本地媒体源"
description: "了解如何在 Home Assistant 中配置本地媒体源，使您的音频和视频文件可在媒体浏览器中使用。"
related:
  - docs: /more-info/local-media/add-media/
    title: 将媒体添加到 Home Assistant
  - docs: /integrations/homeassistant/#media_dirs
    title: 媒体目录配置
  - docs: /integrations/media_source/
    title: 媒体源
---

Home Assistant 内置了媒体浏览器（位于侧边栏的 {% my media_browser title="**Media** > **My media**" %}），可让您浏览和播放本地媒体文件。在使用之前，您需要确保 Home Assistant 可以访问您的媒体文件。

在 {% term "Home Assistant Operating System" %} 上，`/media` 文件夹会自动创建，无需任何配置。在 {% term "Home Assistant Container" %} 上，您需要在启动容器时将一个卷挂载到 `/media`。

存储在媒体目录中的文件仅对已登录 Home Assistant 的用户可访问。这与 [`www` 文件夹](/home-assistant/integrations/http/#hosting-files)不同，后者中的文件无需登录即可公开访问，这适用于通知中的图片等场景，但对于您的个人媒体库来说通常不是您想要的。

## 在 Home Assistant Operating System 上设置媒体文件夹

无需任何设置。Home Assistant 启动后，`/media` 文件夹会自动创建并可在媒体浏览器中使用。

要添加文件，请按照[添加媒体的步骤][add-media]操作。

## 在 Home Assistant Container 上设置媒体文件夹

在 {% term "Home Assistant Container" %} 上，您需要将主机上的一个目录挂载到容器内的 `/media`。这必须在启动或重新创建容器时完成。

### 使用 Docker CLI

在您的 `docker run` 命令中添加 `-v /PATH_TO_YOUR_MEDIA:/media`：

```bash
docker run -d \
  --name homeassistant \
  --privileged \
  --restart=unless-stopped \
  -e TZ=MY_TIME_ZONE \
  -v /PATH_TO_YOUR_CONFIG:/config \
  -v /PATH_TO_YOUR_MEDIA:/media \
  -v /run/dbus:/run/dbus:ro \
  --network=host \
  {{ site.installation.container }}:stable
```

### 使用 Docker Compose

在您的 `compose.yaml` 文件中为 `/media` 添加一个卷条目：

```yaml
services:
  homeassistant:
    container_name: homeassistant
    image: "{{ site.installation.container }}:stable"
    volumes:
      - /PATH_TO_YOUR_CONFIG:/config
      - /PATH_TO_YOUR_MEDIA:/media
      - /etc/localtime:/etc/localtime:ro
      - /run/dbus:/run/dbus:ro
    restart: unless-stopped
    privileged: true
    network_mode: host
    environment:
      TZ: Europe/Amsterdam
```

重启容器后，您的媒体文件将出现在媒体浏览器中，位于 {% my media_browser title="**Media** > **My media**" %} 下。

要添加文件，请按照[添加媒体的步骤][add-media]操作。

## 添加其他媒体目录

这适用于 {% term "Home Assistant Operating System" %} 和 {% term "Home Assistant Container" %}。

您可以向媒体浏览器公开多个媒体目录。例如，Home Assistant OS 上的网络存储路径，或 Home Assistant Container 上的额外挂载卷。

### 前提条件

- 如果您想使用网络存储中的媒体，请先连接网络存储。
  - 请参阅[连接网络存储的说明](/home-assistant/common-tasks/os/#network-storage)。
  - 连接后，网络存储中的媒体会自动添加到本地媒体浏览器。

### 添加其他媒体目录

1. 打开您的 {% term "`configuration.yaml`" %} 文件。
2. 在 `homeassistant:` 下，添加一个包含一个或多个目录的 `media_dirs:` 条目：

    ```yaml
    homeassistant:
      media_dirs:
        media: /media
        recordings: /mnt/recordings
        photos: /mnt/photos
    ```

    每个键是媒体浏览器中显示为文件夹名称的标签。例如，`recordings` 将在媒体浏览器中显示为 "recordings"，指向磁盘上的 `/mnt/recordings`。

    `media_dirs` 下的文件夹会替换默认的媒体文件夹。要在媒体浏览器中保留您的 `/media` 文件夹，也需要将其添加进去，如上例中的 `media: /media`。

3. 保存文件，并[重启 Home Assistant](/home-assistant/common-tasks/general/restarting/#restarting-home-assistant) 以应用更改。
   - 快速重载不会应用对 `media_dirs` 的更改。
4. 要添加文件，请按照[添加媒体的步骤][add-media]操作。

[add-media]: /more-info/local-media/add-media
