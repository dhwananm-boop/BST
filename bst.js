class Node {
    constructor(value) {
        this.value = value;
        this.left = null;
        this.right = null;
    }
}

class BST {
    constructor() {
        this.root = null;
    }

    insert(value) {
        const newNode = new Node(value);
        if (this.root === null) {
            this.root = newNode;
            return true;
        }
        let current = this.root;
        while (true) {
            if (value === current.value) return false;
            if (value < current.value) {
                if (current.left === null) {
                    current.left = newNode;
                    return true;
                }
                current = current.left;
            } else {
                if (current.right === null) {
                    current.right = newNode;
                    return true;
                }
                current = current.right;
            }
        }
    }

    search(value) {
        let current = this.root;
        while (current) {
            if (value === current.value) return true;
            if (value < current.value) current = current.left;
            else current = current.right;
        }
        return false;
    }

    delete(value) {
        this.root = this._deleteNode(this.root, value);
        return true;
    }

    _deleteNode(node, value) {
        if (node === null) return null;

        if (value < node.value) {
            node.left = this._deleteNode(node.left, value);
            return node;
        } else if (value > node.value) {
            node.right = this._deleteNode(node.right, value);
            return node;
        } else {
            if (node.left === null && node.right === null) {
                return null;
            }
            if (node.left === null) {
                return node.right;
            }
            if (node.right === null) {
                return node.left;
            }

            let minRight = node.right;
            while (minRight.left !== null) {
                minRight = minRight.left;
            }
            node.value = minRight.value;
            node.right = this._deleteNode(node.right, minRight.value);
            return node;
        }
    }

    getNodeCount() {
        return this._countNodes(this.root);
    }

    _countNodes(node) {
        if (node === null) return 0;
        return 1 + this._countNodes(node.left) + this._countNodes(node.right);
    }

    getHeight() {
        return this._getHeightHelper(this.root);
    }

    _getHeightHelper(node) {
        if (node === null) return 0;
        return 1 + Math.max(this._getHeightHelper(node.left), this._getHeightHelper(node.right));
    }

    inOrder() {
        const result = [];
        this._inOrderTraversal(this.root, result);
        return result;
    }

    _inOrderTraversal(node, result) {
        if (node !== null) {
            this._inOrderTraversal(node.left, result);
            result.push(node.value);
            this._inOrderTraversal(node.right, result);
        }
    }

    clear() {
        this.root = null;
    }
}

class TreeVisualizer {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');
        this.nodeRadius = 25;
        this.verticalGap = 80;
        this.horizontalGap = 60;
        this.resizeCanvas();
        window.addEventListener('resize', () => this.resizeCanvas());
    }

    resizeCanvas() {
        const container = this.canvas.parentElement;
        this.canvas.width = container.clientWidth;
        this.canvas.height = container.clientHeight;
    }

    draw(tree) {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        if (tree.root === null) {
            this.ctx.font = '16px Arial';
            this.ctx.fillStyle = '#999';
            this.ctx.textAlign = 'center';
            this.ctx.fillText('Tree is empty', this.canvas.width / 2, this.canvas.height / 2);
            return;
        }

        const positions = new Map();
        this._calculatePositions(tree.root, this.canvas.width / 2, 50, this.horizontalGap, positions);
        this._drawConnections(tree.root, positions);
        this._drawNodes(tree.root, positions);
    }

    _calculatePositions(node, x, y, offset, positions) {
        if (node === null) return;

        positions.set(node, { x, y });

        if (node.left !== null) {
            this._calculatePositions(node.left, x - offset, y + this.verticalGap, offset / 2, positions);
        }

        if (node.right !== null) {
            this._calculatePositions(node.right, x + offset, y + this.verticalGap, offset / 2, positions);
        }
    }

    _drawConnections(node, positions) {
        if (node === null) return;

        const pos = positions.get(node);

        if (node.left !== null) {
            const leftPos = positions.get(node.left);
            this.ctx.strokeStyle = '#bbb';
            this.ctx.lineWidth = 2;
            this.ctx.beginPath();
            this.ctx.moveTo(pos.x, pos.y);
            this.ctx.lineTo(leftPos.x, leftPos.y);
            this.ctx.stroke();
            this._drawConnections(node.left, positions);
        }

        if (node.right !== null) {
            const rightPos = positions.get(node.right);
            this.ctx.strokeStyle = '#bbb';
            this.ctx.lineWidth = 2;
            this.ctx.beginPath();
            this.ctx.moveTo(pos.x, pos.y);
            this.ctx.lineTo(rightPos.x, rightPos.y);
            this.ctx.stroke();
            this._drawConnections(node.right, positions);
        }
    }

    _drawNodes(node, positions) {
        if (node === null) return;

        const pos = positions.get(node);

        this.ctx.fillStyle = '#667eea';
        this.ctx.beginPath();
        this.ctx.arc(pos.x, pos.y, this.nodeRadius, 0, Math.PI * 2);
        this.ctx.fill();

        this.ctx.strokeStyle = '#764ba2';
        this.ctx.lineWidth = 2;
        this.ctx.stroke();

        this.ctx.fillStyle = 'white';
        this.ctx.font = 'bold 16px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.textBaseline = 'middle';
        this.ctx.fillText(node.value, pos.x, pos.y);

        this._drawNodes(node.left, positions);
        this._drawNodes(node.right, positions);
    }
}

const bst = new BST();
const visualizer = new TreeVisualizer('canvas');

function showMessage(text, type) {
    const messageEl = document.getElementById('message');
    messageEl.textContent = text;
    messageEl.className = `message ${type}`;
    messageEl.style.display = 'block';
    setTimeout(() => {
        messageEl.style.display = 'none';
    }, 3000);
}

function updateStats() {
    document.getElementById('nodeCount').textContent = bst.getNodeCount();
    document.getElementById('treeHeight').textContent = bst.getHeight();
    const inOrder = bst.inOrder();
    document.getElementById('inOrder').textContent = inOrder.length > 0 ? inOrder.join(', ') : '-';
}

function insertValue() {
    const input = document.getElementById('insertInput');
    const value = parseInt(input.value);

    if (isNaN(value)) {
        showMessage('Please enter a valid number', 'error');
        return;
    }

    if (bst.search(value)) {
        showMessage(`Value ${value} already exists in the tree`, 'error');
        return;
    }

    bst.insert(value);
    showMessage(`Value ${value} inserted successfully`, 'success');
    input.value = '';
    updateStats();
    visualizer.draw(bst);
}

function deleteValue() {
    const input = document.getElementById('deleteInput');
    const value = parseInt(input.value);

    if (isNaN(value)) {
        showMessage('Please enter a valid number', 'error');
        return;
    }

    if (!bst.search(value)) {
        showMessage(`Value ${value} not found in the tree`, 'error');
        return;
    }

    bst.delete(value);
    showMessage(`Value ${value} deleted successfully`, 'success');
    input.value = '';
    updateStats();
    visualizer.draw(bst);
}

function clearTree() {
    if (bst.getNodeCount() === 0) {
        showMessage('Tree is already empty', 'error');
        return;
    }
    bst.clear();
    showMessage('Tree cleared successfully', 'success');
    updateStats();
    visualizer.draw(bst);
}

document.getElementById('insertInput').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') insertValue();
});

document.getElementById('deleteInput').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') deleteValue();
});

updateStats();
visualizer.draw(bst);
