{% tabbed_block %}

- title: 安装
  content: |

    ```bash
    docker run -d \
      --name homeassistant \
      --privileged \
      --restart=unless-stopped \
      --stop-timeout 60 \
      -e TZ=MY_TIME_ZONE \
      -v /PATH_TO_YOUR_CONFIG:/config \
      -v /run/dbus:/run/dbus:ro \
      --network=host \
      {{ site.installation.container }}:{{ include.tag | default: 'stable' }}
    ```

- title: 更新
  content: |

    ```bash
    # 如果返回 "Image is up to date"，则可以到此为止
    docker pull {{ site.installation.container }}:{{ include.tag | default: 'stable' }}
    ```

    ```bash
    # 停止正在运行的容器
    docker stop homeassistant
    ```

    ```bash
    # 将其从 Docker 的容器列表中移除
    docker rm homeassistant
    ```

    ```bash
    # 最后，启动一个新容器
    docker run -d \
      --name homeassistant \
      --restart=unless-stopped \
      --stop-timeout 60 \
      --privileged \
      -e TZ=MY_TIME_ZONE \
      -v /PATH_TO_YOUR_CONFIG:/config \
      -v /run/dbus:/run/dbus:ro \
      --network=host \
      {{ site.installation.container }}:{{ include.tag | default: 'stable' }}
    ```

{% endtabbed_block %}
