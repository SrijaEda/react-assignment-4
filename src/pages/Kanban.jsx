import React, { useState } from "react";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";

const initial = {
  todo: [
    { id: "t1", content: "Create movie listing" },
    { id: "t2", content: "Add pricing" },
  ],
  doing: [{ id: "d1", content: "Design ticket page" }],
  done: [{ id: "c1", content: "Setup repo" }],
};

export default function KanbanPage() {
  const [cols, setCols] = useState(initial);

  function onDragEnd(result) {
    const { source, destination } = result;
    if (!destination) return;
    if (
      source.droppableId === destination.droppableId &&
      source.index === destination.index
    )
      return;

    const sourceCol = Array.from(cols[source.droppableId]);
    const [moved] = sourceCol.splice(source.index, 1);
    const destCol = Array.from(cols[destination.droppableId]);
    destCol.splice(destination.index, 0, moved);

    setCols((prev) => ({
      ...prev,
      [source.droppableId]: sourceCol,
      [destination.droppableId]: destCol,
    }));
  }

  return (
    <div>
      <h1 className="text-xl font-semibold mb-4">Kanban</h1>
      <DragDropContext onDragEnd={onDragEnd}>
        <div className="flex gap-4">
          {Object.keys(cols).map((key) => (
            <Droppable droppableId={key} key={key}>
              {(provided) => (
                <div
                  ref={provided.innerRef}
                  {...provided.droppableProps}
                  className="bg-white dark:bg-gray-800 p-3 rounded w-72"
                >
                  <h3 className="font-medium capitalize">{key}</h3>
                  <div className="mt-2 space-y-2 min-h-[50px]">
                    {cols[key].map((item, idx) => (
                      <Draggable draggableId={item.id} index={idx} key={item.id}>
                        {(prov) => (
                          <div
                            ref={prov.innerRef}
                            {...prov.draggableProps}
                            {...prov.dragHandleProps}
                            className="p-2 bg-gray-100 dark:bg-gray-700 rounded"
                          >
                            {item.content}
                          </div>
                        )}
                      </Draggable>
                    ))}
                    {provided.placeholder}
                  </div>
                </div>
              )}
            </Droppable>
          ))}
        </div>
      </DragDropContext>
    </div>
  );
}
