figma.showUI(__html__, { width: 460, height: 700, themeColors: true });

figma.ui.onmessage = (msg) => {
  if (msg.type === 'insert-svg') {
    try {
      const node = figma.createNodeFromSvg(msg.svg);
      node.name = msg.name || 'Falcon asset';
      figma.currentPage.appendChild(node);
      figma.viewport.scrollAndZoomIntoView([node]);
      figma.currentPage.selection = [node];
      figma.notify((msg.name || 'Asset') + ' inserted');
    } catch (err) {
      figma.notify('Could not insert SVG: ' + err.message, { error: true });
    }
  } else if (msg.type === 'insert-image') {
    try {
      const bytes = msg.bytes instanceof Uint8Array ? msg.bytes : new Uint8Array(msg.bytes);
      const image = figma.createImage(bytes);
      const rect = figma.createRectangle();
      const w = msg.width || 400;
      const h = msg.height || 400;
      rect.resize(w, h);
      rect.fills = [{ type: 'IMAGE', scaleMode: 'FILL', imageHash: image.hash }];
      rect.effects = [{
        type: 'TEXTURE',
        visible: true,
        noiseSize: msg.noiseSize,
        radius: msg.radius,
        clipToShape: !!msg.clipToShape
      }];
      rect.name = msg.name || 'Painted photo';
      figma.currentPage.appendChild(rect);
      figma.viewport.scrollAndZoomIntoView([rect]);
      figma.currentPage.selection = [rect];
      figma.notify((msg.name || 'Image') + ' inserted with texture effect');
    } catch (err) {
      figma.notify('Could not insert image: ' + err.message, { error: true });
    }
  } else if (msg.type === 'close') {
    figma.closePlugin();
  }
};
