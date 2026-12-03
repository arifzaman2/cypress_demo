FROM cypress/included:cypress-16.5.0-node-26.14.0-chrome-158.0.8127.88-1-ff-161.0-edge-158.0.4370.45-1

ENV QT_X11_NO_MITSHM=1 \
  _X11_NO_MITSHM=1 \
  _MITSHM=0

WORKDIR /cypress_demo
