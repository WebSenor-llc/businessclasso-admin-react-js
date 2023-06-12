import { Paper } from '@material-ui/core';
import React from 'react';
const data = {
  "default": "layout1",
  "layouts": {

    "layout1": {
      "name": "Horizontal Layout 1 Column(3x2)",
      "structure": [
        {
          "class": "cols-1",
          "width": 960,
          "height": 480,
          "default": "https://via.placeholder.com/{width}X{height}?text=Placeholder%20{sequence}%20({width}X{height})"
        }
      ]
    }
    ,

    "layout2": {
      "name": "Horizontal Layout 1 Column",
      "structure": [
        {
          "class": "cols-1",
          "width": 960,
          "height": 360,
          "default": "https://via.placeholder.com/{width}X{height}?text=Placeholder%20{sequence}%20({width}X{height})"
        }]
    },

    "layout3": {
      "name": "Horizontal Layout 2 Column",
      "class": "cols-2",
      "structure": [
        {

          "width": 480,
          "height": 280,
          "default": "https://via.placeholder.com/{width}X{height}?text=Placeholder%20{sequence}%20({width}X{height})"
        },
        {

          "width": 480,
          "height": 280,
          "default": "https://via.placeholder.com/{width}X{height}?text=Placeholder%20{sequence}%20({width}X{height})"
        }]
    }
    ,
    "layout4": {
      "name": "Horizontal Layout 3 Column",
      "class": "cols-3",
      "structure": [
        {
          "width": 320,
          "height": 320,
          "default": "https://via.placeholder.com/{width}X{height}?text=Placeholder%20{sequence}%20({width}X{height})"
        },
        {
          "width": 320,
          "height": 320,
          "default": "https://via.placeholder.com/{width}X{height}?text=Placeholder%20{sequence}%20({width}X{height})"
        },
        {
          "width": 320,
          "height": 320,
          "default": "https://via.placeholder.com/{width}X{height}?text=Placeholder%20{sequence}%20({width}X{height})"
        }]
    }
    ,


    "layout5": {
      "name": "Horizontal Layout 4 Column",
      "class": "cols-4",
      "structure": [
        {
          "width": 240,
          "height": 240,
          "default": "https://via.placeholder.com/240X240?text=Placeholder%200%20(240X240)"
        },
        {
          "width": 240,
          "height": 240,
          "default": "https://via.placeholder.com/240X240?text=Placeholder%201%20(240X240)"
        },
        {
          "width": 240,
          "height": 240,
          "default": "https://via.placeholder.com/240X240?text=Placeholder%202%20(240X240)"
        },
        {
          "width": 240,
          "height": 240,
          "default": "https://via.placeholder.com/240X240?text=Placeholder%202%20(240X240)"
        }]
    }
    ,

    "layout6": {
      "name": "Vertical Layout 2 Row",
      "class": "rows-2",
      "structure": [
        {
          "width": 960,
          "height": 360,
          "default": "https://via.placeholder.com/{width}X{height}?text=Placeholder%20{sequence}%20({width}X{height})"
        },
        {
          "width": 960,
          "height": 360,
          "default": "https://via.placeholder.com/{width}X{height}?text=Placeholder%20{sequence}%20({width}X{height})"
        }]
    }
    ,

    "layout7": {
      "name": "Vertical Layout 2 Row(3x2)",
      "class": "rows-2",
      "structure": [
        {
          "width": 960,
          "height": 480,
          "default": "https://via.placeholder.com/{width}X{height}?text=Placeholder%20{sequence}%20({width}X{height})"
        },
        {
          "width": 960,
          "height": 480,
          "default": "https://via.placeholder.com/{width}X{height}?text=Placeholder%20{sequence}%20({width}X{height})"
        }]
    }
    ,


    "layout8": {
      "name": "Vertical Layout 3 Row",
      "class": "rows-3",
      "structure": [
        {
          "width": 960,
          "height": 360,
          "default": "https://via.placeholder.com/{width}X{height}?text=Placeholder%20{sequence}%20({width}X{height})"
        },
        {
          "width": 960,
          "height": 360,
          "default": "https://via.placeholder.com/{width}X{height}?text=Placeholder%20{sequence}%20({width}X{height})"
        },
        {
          "width": 960,
          "height": 360,
          "default": "https://via.placeholder.com/{width}X{height}?text=Placeholder%20{sequence}%20({width}X{height})"
        }]
    }
    ,


    "layout9": {
      "name": "Vertical Layout 3 Row(3x2)",
      "class": "rows-3",
      "structure": [
        {
          "width": 960,
          "height": 480,
          "default": "https://via.placeholder.com/{width}X{height}?text=Placeholder%20{sequence}%20({width}X{height})"
        },
        {
          "width": 960,
          "height": 480,
          "default": "https://via.placeholder.com/{width}X{height}?text=Placeholder%20{sequence}%20({width}X{height})"
        },
        {
          "width": 960,
          "height": 480,
          "default": "https://via.placeholder.com/{width}X{height}?text=Placeholder%20{sequence}%20({width}X{height})"
        }]
    }
    ,


    "layout10": {
      "name": "Vertical Layout 4 Row",
      "class": "rows-4",
      "structure": [
        {
          "width": 960,
          "height": 360,
          "default": "https://via.placeholder.com/{width}X{height}?text=Placeholder%20{sequence}%20({width}X{height})"
        },
        {
          "width": 960,
          "height": 360,
          "default": "https://via.placeholder.com/{width}X{height}?text=Placeholder%20{sequence}%20({width}X{height})"
        },
        {
          "width": 960,
          "height": 360,
          "default": "https://via.placeholder.com/{width}X{height}?text=Placeholder%20{sequence}%20({width}X{height})"
        }, {
          "width": 960,
          "height": 360,
          "default": "https://via.placeholder.com/{width}X{height}?text=Placeholder%20{sequence}%20({width}X{height})"
        }]
    }
    ,

    "layout11": {
      "name": "Vertical Layout 4 Row(3x2)",
      "class": "rows-4",
      "structure": [
        {
          "width": 960,
          "height": 480,
          "default": "https://via.placeholder.com/{width}X{height}?text=Placeholder%20{sequence}%20({width}X{height})"
        },
        {
          "width": 960,
          "height": 480,
          "default": "https://via.placeholder.com/{width}X{height}?text=Placeholder%20{sequence}%20({width}X{height})"
        },
        {
          "width": 960,
          "height": 480,
          "default": "https://via.placeholder.com/{width}X{height}?text=Placeholder%20{sequence}%20({width}X{height})"
        }, {
          "width": 960,
          "height": 480,
          "default": "https://via.placeholder.com/{width}X{height}?text=Placeholder%20{sequence}%20({width}X{height})"
        }]
    }
    ,

    "layout12": {
      "name": "Layout 3 Image (I / (I + I))",
      "class": "cols-2 ",
      "span": "col-span-2",
      "structure": [
        {
          "class": "cols-1",
          "span": "col-span-2",
          "width": 480,
          "height": 280,
          "default": "https://via.placeholder.com/{width}X{height}?text=Placeholder%20{sequence}%20({width}X{height})"
        },
        {
          "width": 480,
          "height": 280,
          "default": "https://via.placeholder.com/{width}X{height}?text=Placeholder%20{sequence}%20({width}X{height})"
        },
        {
          "width": 480,
          "height": 280,
          "default": "https://via.placeholder.com/{width}X{height}?text=Placeholder%20{sequence}%20({width}X{height})"

        }
      ]
    }
    ,


    "layout13": {
      "name": "Layout 3 Image ((I + I) / I)",
      "class": "cols-2 ",
      "span": "col-span-2",
      "structure": [
        {

          "width": 480,
          "height": 230,
          "default": "https://via.placeholder.com/{width}X{height}?text=Placeholder%20{sequence}%20({width}X{height})"
        },
        {
          "width": 480,
          "height": 230,
          "default": "https://via.placeholder.com/{width}X{height}?text=Placeholder%20{sequence}%20({width}X{height})"
        },
        {
          "class": "cols-1",
          "span": "col-span-2",
          "width": 480,
          "height": 480,
          "default": "https://via.placeholder.com/{width}X{height}?text=Placeholder%20{sequence}%20({width}X{height})"
        }

      ]
    }
    ,



    "layout14": {
      "name": "Layout 3 Image (I / (I / I))",
      "class": "rows-3 ",
      "span": "col-span-2",
      "structure": [
        {
          "class": "rows-1",
          "span": "row-span-2",
          "width": 960,
          "height": 480,
          "default": "https://via.placeholder.com/{width}X{height}?text=Placeholder%20{sequence}%20({width}X{height})"
        },
        {

          "width": 960,
          "height": 240,
          "default": "https://via.placeholder.com/{width}X{height}?text=Placeholder%20{sequence}%20({width}X{height})"
        },
        {

          "width": 960,
          "height": 240,
          "default": "https://via.placeholder.com/{width}X{height}?text=Placeholder%20{sequence}%20({width}X{height})"
        }]
    }
    ,


    "layout15": {
      "name": "Layout 4 Image ((I + I) / (I + I))",
      "class": "cols-2",
      "structure": [
        {

          "width": 480,
          "height": 280,
          "default": "https://via.placeholder.com/{width}X{height}?text=Placeholder%20{sequence}%20({width}X{height})"
        },
        {

          "width": 480,
          "height": 280,
          "default": "https://via.placeholder.com/{width}X{height}?text=Placeholder%20{sequence}%20({width}X{height})"
        },
        {

          "width": 480,
          "height": 280,
          "default": "https://via.placeholder.com/{width}X{height}?text=Placeholder%20{sequence}%20({width}X{height})"
        },
        {

          "width": 480,
          "height": 280,
          "default": "https://via.placeholder.com/{width}X{height}?text=Placeholder%20{sequence}%20({width}X{height})"
        }]
    }
    ,


    "layout16": {
      "name": "Layout 5 Image (I + ((I + I) / (I + I)))",
      "class": "rows-2 grid-flow-col",
      "structure": [
        {
          "span": "row-span-2",
          "width": 480,
          "height": 500,
          "default": "https://via.placeholder.com/{width}X{height}?text=Placeholder%20{sequence}%20({width}X{height})"
        },
        {
          "width": 240,
          "height": 240,
          "default": "https://via.placeholder.com/{width}X{height}?text=Placeholder%20{sequence}%20({width}X{height})"
        },
        {
          "width": 240,
          "height": 240,
          "default": "https://via.placeholder.com/{width}X{height}?text=Placeholder%20{sequence}%20({width}X{height})"
        },
        {
          "width": 240,
          "height": 240,
          "default": "https://via.placeholder.com/{width}X{height}?text=Placeholder%20{sequence}%20({width}X{height})"
        },
        {
          "width": 240,
          "height": 240,
          "default": "https://via.placeholder.com/{width}X{height}?text=Placeholder%20{sequence}%20({width}X{height})"
        }
      ]
    }
    ,


    "layout17": {
      "name": "Layout 5 Image (((I + I) / (I + I)) + I)",
      "class": "rows-2 grid-flow-col",
      "structure": [
        {
          "width": 240,
          "height": 240,
          "default": "https://via.placeholder.com/{width}X{height}?text=Placeholder%20{sequence}%20({width}X{height})"
        },
        {

          "width": 240,
          "height": 240,
          "default": "https://via.placeholder.com/{width}X{height}?text=Placeholder%20{sequence}%20({width}X{height})"
        },
        {

          "width": 240,
          "height": 240,
          "default": "https://via.placeholder.com/{width}X{height}?text=Placeholder%20{sequence}%20({width}X{height})"
        },
        {

          "width": 240,
          "height": 240,
          "default": "https://via.placeholder.com/{width}X{height}?text=Placeholder%20{sequence}%20({width}X{height})"
        },
        {
          "span": "row-span-2",
          "width": 480,
          "height": 500,
          "default": "https://via.placeholder.com/{width}X{height}?text=Placeholder%20{sequence}%20({width}X{height})"
        }]
    }
    ,


    "layout18": {
      "name": "Layout 5 Image ((I + I) / (I + I + I))",
      "class": "cols-6",
      "structure": [
        {
          "span": "col-start-1 col-end-4",
          "width": 480,
          "height": 240,
          "default": "https://via.placeholder.com/{width}X{height}?text=Placeholder%20{sequence}%20({width}X{height})"
        },
        {
          "span": "col-start-4 col-end-7",
          "width": 480,
          "height": 240,
          "default": "https://via.placeholder.com/{width}X{height}?text=Placeholder%20{sequence}%20({width}X{height})"
        },
        {
          "span": "col-start-1 col-end-3",
          "width": 320,
          "height": 320,
          "default": "https://via.placeholder.com/{width}X{height}?text=Placeholder%20{sequence}%20({width}X{height})"
        },
        {
          "span": "col-start-3 col-end-5",
          "width": 320,
          "height": 320,
          "default": "https://via.placeholder.com/{width}X{height}?text=Placeholder%20{sequence}%20({width}X{height})"
        },
        {
          "span": "col-start-5  col-end-7",
          "width": 320,
          "height": 320,
          "default": "https://via.placeholder.com/{width}X{height}?text=Placeholder%20{sequence}%20({width}X{height})"
        }
      ]
    }
    ,


    "layout19": {
      "name": "Layout 5 Image ((I + I + I) / (I + I))",
      "class": "cols-6",
      "structure": [
        {
          "span": "col-start-1 col-end-3",
          "width": 320,
          "height": 320,
          "default": "https://via.placeholder.com/{width}X{height}?text=Placeholder%20{sequence}%20({width}X{height})"
        },
        {
          "span": "col-start-3 col-end-5",
          "width": 320,
          "height": 320,
          "default": "https://via.placeholder.com/{width}X{height}?text=Placeholder%20{sequence}%20({width}X{height})"
        },
        {
          "span": "col-start-5  col-end-7",
          "width": 320,
          "height": 320,
          "default": "https://via.placeholder.com/{width}X{height}?text=Placeholder%20{sequence}%20({width}X{height})"
        },
        {
          "span": "col-start-1 col-end-4",
          "width": 480,
          "height": 240,
          "default": "https://via.placeholder.com/{width}X{height}?text=Placeholder%20{sequence}%20({width}X{height})"
        },
        {
          "span": "col-start-4 col-end-7",
          "width": 480,
          "height": 240,
          "default": "https://via.placeholder.com/{width}X{height}?text=Placeholder%20{sequence}%20({width}X{height})"
        }]
    }
    ,


    "layout20": {
      "name": "Layout 5 Image ((I) / (I + I + I + I))",
      "class": "cols-8",
      "structure": [
        {
          "span": "col-start-1 col-end-9",
          "width": 960,
          "height": 240,
          "default": "https://via.placeholder.com/{width}X{height}?text=Placeholder%20{sequence}%20({width}X{height})"
        },
        {
          "span": "col-start-1 col-end-3",
          "width": 240,
          "height": 240,
          "default": "https://via.placeholder.com/{width}X{height}?text=Placeholder%20{sequence}%20({width}X{height})"
        },
        {
          "span": "col-start-3 col-end-5",
          "width": 240,
          "height": 240,
          "default": "https://via.placeholder.com/{width}X{height}?text=Placeholder%20{sequence}%20({width}X{height})"
        },
        {
          "span": "col-start-5 col-end-7",
          "width": 240,
          "height": 240,
          "default": "https://via.placeholder.com/{width}X{height}?text=Placeholder%20{sequence}%20({width}X{height})"
        },
        {
          "span": "col-start-7 col-end-9",
          "width": 240,
          "height": 240,
          "default": "https://via.placeholder.com/{width}X{height}?text=Placeholder%20{sequence}%20({width}X{height})"
        }]
    }
    ,


    "layout21": {
      "name": "Layout 5 Image ((I + I + I + I) / (I))",
      "class": "cols-8",
      "structure": [
        {
          "span": "col-start-1 col-end-3",
          "width": 240,
          "height": 240,
          "default": "https://via.placeholder.com/{width}X{height}?text=Placeholder%20{sequence}%20({width}X{height})"
        },
        {
          "span": "col-start-3 col-end-5",
          "width": 240,
          "height": 240,
          "default": "https://via.placeholder.com/{width}X{height}?text=Placeholder%20{sequence}%20({width}X{height})"
        },
        {
          "span": "col-start-5 col-end-7",
          "width": 240,
          "height": 240,
          "default": "https://via.placeholder.com/{width}X{height}?text=Placeholder%20{sequence}%20({width}X{height})"
        },
        {
          "span": "col-start-7 col-end-9",
          "width": 240,
          "height": 240,
          "default": "https://via.placeholder.com/{width}X{height}?text=Placeholder%20{sequence}%20({width}X{height})"
        },
        {
          "span": "col-start-1 col-end-9",
          "width": 960,
          "height": 240,
          "default": "https://via.placeholder.com/{width}X{height}?text=Placeholder%20{sequence}%20({width}X{height})"
        }]
    }
    ,


    "layout22": {
      "name": "Layout 5 Image ((I + I) / (I) / (I + I))",
      "class": "cols-6",
      "structure": [
        {
          "span": "col-start-1 col-end-4",
          "width": 480,
          "height": 240,
          "default": "https://via.placeholder.com/{width}X{height}?text=Placeholder%20{sequence}%20({width}X{height})"
        },
        {
          "span": "col-start-4 col-end-7",
          "width": 480,
          "height": 240,
          "default": "https://via.placeholder.com/{width}X{height}?text=Placeholder%20{sequence}%20({width}X{height})"
        },
        {
          "span": "col-start-1 col-end-7",
          "width": 960,
          "height": 240,
          "default": "https://via.placeholder.com/{width}X{height}?text=Placeholder%20{sequence}%20({width}X{height})"
        },
        {
          "span": "col-start-1 col-end-4",
          "width": 480,
          "height": 240,
          "default": "https://via.placeholder.com/{width}X{height}?text=Placeholder%20{sequence}%20({width}X{height})"
        },
        {
          "span": "col-start-4 col-end-7",
          "width": 480,
          "height": 240,
          "default": "https://via.placeholder.com/{width}X{height}?text=Placeholder%20{sequence}%20({width}X{height})"
        }]
    }
    ,

    "layout23": {
      "name": "Layout 5 Image ((I) / (I + I) / (I + I))",
      "class": "cols-6",
      "structure": [
        {
          "span": "col-start-1 col-end-7",
          "width": 960,
          "height": 240,
          "default": "https://via.placeholder.com/{width}X{height}?text=Placeholder%20{sequence}%20({width}X{height})"
        },
        {
          "span": "col-start-1 col-end-4",
          "width": 480,
          "height": 240,
          "default": "https://via.placeholder.com/{width}X{height}?text=Placeholder%20{sequence}%20({width}X{height})"
        },
        {
          "span": "col-start-4 col-end-7",
          "width": 480,
          "height": 240,
          "default": "https://via.placeholder.com/{width}X{height}?text=Placeholder%20{sequence}%20({width}X{height})"
        },
        {
          "span": "col-start-1 col-end-4",
          "width": 480,
          "height": 240,
          "default": "https://via.placeholder.com/{width}X{height}?text=Placeholder%20{sequence}%20({width}X{height})"
        },
        {
          "span": "col-start-4 col-end-7",
          "width": 480,
          "height": 240,
          "default": "https://via.placeholder.com/{width}X{height}?text=Placeholder%20{sequence}%20({width}X{height})"
        }]
    }
    ,


    "layout24": {
      "name": "Layout 5 Image ((I + I) / (I + I) / (I))",
      "class": "cols-6",
      "structure": [
        {
          "span": "col-start-1 col-end-4",
          "width": 480,
          "height": 240,
          "default": "https://via.placeholder.com/{width}X{height}?text=Placeholder%20{sequence}%20({width}X{height})"
        },
        {
          "span": "col-start-4 col-end-7",
          "width": 480,
          "height": 240,
          "default": "https://via.placeholder.com/{width}X{height}?text=Placeholder%20{sequence}%20({width}X{height})"
        },
        {
          "span": "col-start-1 col-end-4",
          "width": 480,
          "height": 240,
          "default": "https://via.placeholder.com/{width}X{height}?text=Placeholder%20{sequence}%20({width}X{height})"
        },
        {
          "span": "col-start-4 col-end-7",
          "width": 480,
          "height": 240,
          "default": "https://via.placeholder.com/{width}X{height}?text=Placeholder%20{sequence}%20({width}X{height})"
        },
        {
          "span": "col-start-1 col-end-7",
          "width": 960,
          "height": 240,
          "default": "https://via.placeholder.com/{width}X{height}?text=Placeholder%20{sequence}%20({width}X{height})"
        }
      ]
    }
  }

}
function FuseDynamicLayout(props) {
  return (

    <Paper className="w-full  rounded-8 shadow-1 fuse-detail-card ">
      {typeof props.layout !== 'undefined' &&
        <div className="items-center content-start justify-between p-16 gap-10">
          <div className={`grid gap-12 w-full grid-${props.layout.class} ${props.layout.span}`}>
            {props?.layout?.structure.map((item, key) => (
              <React.Fragment>
                <div className={`grid  grid-${item.class} ${item.span}`} >
                  {item.references_id !== null ?
                    <React.Fragment>
                      <div >
                        <img src={item.url} className='w-full' style={{
                          height: item.height,
                          // width: item.width
                        }} onClick={() => props.onClick(true, item, key)} />

                        {/* {item.references_id !== null ? "" : <Typography><span className='text-red text-2xl'>*</span>{` recommend width-${item.width}  and height-${item.height}`}</Typography>} */}
                      </div>
                    </React.Fragment>
                    :
                    <React.Fragment>

                      <img src={item.default.replaceAll("{width}", item.width).replaceAll("{height}", item.height).replace("{sequence}", key)} className='w-full' style={{
                        height: item.height,
                        // width: item.width,
                      }} onClick={() => props.onClick(true, item, key)} />

                      {/* {item.references_id !== null ? "" : <Typography><span className='text-red text-2xl'>*</span>{` recommend width-${item.width}  and height-${item.height}`}</Typography>} */}

                    </React.Fragment>
                  }

                </div>
              </React.Fragment>
            ))}

          </div>


        </div>}
    </Paper >
  );
}
export default FuseDynamicLayout;
